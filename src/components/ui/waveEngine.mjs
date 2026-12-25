function makeSurface(image){
 const canvas=document.createElement('canvas');
 image.after(canvas);
 const gl=canvas.getContext('webgl',{alpha:false,antialias:false});
 if(!gl){
   canvas.remove();
   image.parentNode.style.overflow='hidden';
   return time=>{image.style.transform='scale(1.08) translate('+1.5*Math.sin(time*.42)+'%,'+2.7*Math.sin(time*.56)+'%)'};
 }
 canvas.width=1715;canvas.height=1148;
 gl.viewport(0,0,canvas.width,canvas.height);
 const program=gl.createProgram();
 function shader(type,code){
   const s=gl.createShader(type);gl.shaderSource(s,code);gl.compileShader(s);
   if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
   gl.attachShader(program,s);
 }
 shader(gl.VERTEX_SHADER,`
 attribute vec2 uv;
 varying vec2 st;
 uniform float time;
 void main(){
   st=uv*vec2(.994,.983)+vec2(.003,.005);
   vec2 p=uv*2.-1.;
   float x=uv.x,y=uv.y;
   float a=8.4*x+3.6*y-time*.63;
   float b=13.*y-5.*x+time*.43;
   float h=sin(a)+.54*sin(b)+.24*sin(17.*x+11.*y-time*.84);
   float depth=1.+.039*h;
   vec2 offset=vec2(.029*cos(a)+.011*sin(b),.071*h);
   vec2 edge=1.-pow(abs(p),vec2(4.));
   vec2 pos=p+edge*(offset+p*(1./depth-1.));
   gl_Position=vec4(pos.x*depth,-pos.y*depth,0.,depth);
 }`);
 shader(gl.FRAGMENT_SHADER,`
 precision highp float;
 varying vec2 st;
 uniform sampler2D field;
 void main(){gl_FragColor=texture2D(field,st);}
 `);
 gl.linkProgram(program);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
 gl.useProgram(program);
 const vertices=[];
 for(let j=0;j<80;j++)for(let i=0;i<120;i++){
  const x=i/120,y=j/80,u=(i+1)/120,v=(j+1)/80;
  vertices.push(x,y,u,y,x,v,x,v,u,y,u,v);
 }
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.STATIC_DRAW);
 const attr=gl.getAttribLocation(program,'uv');
 gl.enableVertexAttribArray(attr);gl.vertexAttribPointer(attr,2,gl.FLOAT,false,0,0);
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
 for(const axis of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,axis,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
 const clock=gl.getUniformLocation(program,'time');
 return seconds=>{gl.uniform1f(clock,seconds);gl.drawArrays(gl.TRIANGLES,0,vertices.length/2)};
}

export function startWave(root){
let renderWave,frameId;
const img=root.querySelector('img'), c=root.querySelector('canvas'),g=c.getContext('2d');
const W=1143,H=765,particles=[],stars=[];
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches, mx=-500,my=-500,r=40,energy=0,t=0,last=0,seed=73;
const rand=()=> (seed=seed*16807%2147483647)/2147483647;
function init(){
 c.width=W;c.height=H;g.drawImage(img,0,0);
 const pixels=g.getImageData(0,0,W,H).data;
 for(let i=0;i<72000;i++){
 const x=3+rand()*1136|0,y=3+rand()*753|0,L=pixels[4*(y*W+x)];
 if(L>33&&rand()<.48)particles.push({x,y,z:rand()*2-1,p:rand()*6.283,a:Math.min(.8,L/180)});
 }
 for(let i=0;i<3800;i++)stars.push([rand()*W,rand()*H,rand()*6.28]);
 c.width=W*2;c.height=H*2;g.scale(2,2);
 frameId=requestAnimationFrame(draw);
}
function draw(now){
 if(paused)return;
 g.clearRect(0,0,W,H);
 const dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;
  renderWave(t);
 const fade=Math.min(1,t*.65);
 g.fillStyle='#f5f7ff';
 for(const n of particles){
 const a=t*.29+n.p,z=n.z*42+18*Math.sin(a),s=900/(900+z);
 const x=n.x+s*10*Math.sin(a),y=n.y+s*(3*Math.cos(a)-5*Math.sin(a)) ;
 g.globalAlpha=fade*n.a*(.48+.4*Math.sin(n.p*7+t*.65));
 g.beginPath();g.arc(x,y,(.32+.65*n.a)*s,0,6.284);g.fill();
 }
 energy=Math.max(0,energy-dt*.65);
 if(energy>0){
 const near=[];
 for(const [x,y,p] of stars){
 const X=x+4*Math.sin(p+t*.24),Y=y+3*Math.cos(p+t*.28),D=Math.hypot(X-mx,Y-my);
 if(D<r)near.push([X,Y,D]);
 }
 near.sort((a,b)=>a[2]-b[2]);near.length=Math.min(9,near.length);
 g.strokeStyle='#eee';g.lineWidth=.75;
 near.forEach(([x,y,d],i)=>{
 g.globalAlpha=energy*(1-d/r)**.55;
 g.beginPath();g.arc(x,y,1.35,0,6.29);g.fill();
 if(!i)return;
 let k=0;for(let j=1;j<i;j++)if(Math.hypot(near[j][0]-x,near[j][1]-y)<Math.hypot(near[k][0]-x,near[k][1]-y))k=j;
 g.globalAlpha*=.78;g.beginPath();g.moveTo(x,y);g.lineTo(near[k][0],near[k][1]);g.stroke();
 });
 }
 frameId=requestAnimationFrame(draw);
}
const move=e=>{let rect=c.getBoundingClientRect();mx=(e.clientX-rect.left)*W/rect.width;my=(e.clientY-rect.top)*H/rect.height;r=Math.min(85,40*W/rect.width);energy=1};

let disposed=false;
const parent=root.parentElement;
parent.addEventListener('pointermove',move);
img.decode().then(()=>{
 if(disposed||paused)return;
 renderWave=makeSurface(img);
 renderWave(0);
 init();
}).catch(()=>{if(!disposed)root.querySelector('canvas:not(:last-child)')?.remove()});
return ()=>{
 disposed=true;
 cancelAnimationFrame(frameId);
 parent.removeEventListener('pointermove',move);
 root.querySelector('canvas:not(:last-child)')?.remove();
};
}
