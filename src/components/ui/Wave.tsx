"use client";
import {useEffect,useRef} from "react";
import {startWave} from "./waveEngine.mjs";

export function Wave() {
  const host=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const root=host.current;
    if(!root) return;
    return startWave(root);
  },[]);
  return <div className="campus-wave" ref={host} aria-hidden="true"><img src="/campus-wave.webp" alt="" /><canvas /></div>;
}
