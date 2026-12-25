"use client";
import {useState} from "react";
import {Wave} from "@/components/ui/Wave";
export default function HomePage(){
 const [open,setOpen]=useState(false);
 return <div className="v8-home" onKeyDown={e=>{if(e.key==="Escape")setOpen(false)}}>
<svg width="0" height="0" style={{position:"absolute"}} aria-hidden="true"><defs>
<symbol id="logo" viewBox="0 0 36 36"><path fill="currentColor" stroke="none" d="M0 11 18 2l18 9-18 9zM3 16l15 7 15-7v5l-15 7-15-7zm0 8 15 7 15-7v4l-15 7-15-7z"/></symbol>
<symbol id="arrow" viewBox="0 0 24 24"><path d="M4 12h16m-7-7 7 7-7 7"/></symbol>
<symbol id="out" viewBox="0 0 24 24"><path d="M5 19 19 5M6 5h13v13"/></symbol>
</defs></svg>
<main>
<section className="hero" id="home">
<Wave/>
<header><a className="brand" href="#home"><svg><use href="#logo"/></svg>CampusHub</a>
<nav id="links" className={open?"open":""} onClick={()=>setOpen(false)}><a href="#features">Features</a><a href="/resources">Resources</a><a href="/requests">Requests</a></nav>
<div className="actions"><a href="/login">Log in</a><a className="solid" href="/register">Get started <svg><use href="#out"/></svg></a><button id="menu" aria-expanded={open} onClick={()=>setOpen(!open)} aria-controls="links" aria-label="Menu"><svg viewBox="0 0 24 24"><path d="M2 8h20M2 16h20"/></svg></button></div></header>
<div className="copy">
<h1>Your campus.<br/><em>Connected.</em></h1>
<p>Find notes and past papers, share study material, and request what you need from fellow students.</p>
<div className="cta"><a className="solid" href="/resources">Explore resources <svg><use href="#arrow"/></svg></a><a className="ghost" href="/upload"><svg viewBox="0 0 24 24"><path d="M12 16V3M7 8l5-5 5 5M4 15v5h16v-5"/></svg>Share notes</a></div>
</div>
<div className="bottom"><a href="#features"><svg><use href="#arrow"/></svg>Scroll to explore</a></div>
</section>
<section id="features">
<h2>Study together.</h2>
<div className="grid">
<a href="/resources"><svg viewBox="0 0 24 24"><path d="M3 4v16M7 4v16m4-16v16m3-15 5 15"/></svg><h3>Browse resources <svg><use href="#out"/></svg></h3><p>Filter notes and previous years’ papers by branch, semester and subject.</p></a>
<a href="/upload"><svg viewBox="0 0 24 24"><path d="M12 16V3M7 8l5-5 5 5M4 15v5h16v-5"/></svg><h3>Share your notes <svg><use href="#out"/></svg></h3><p>Upload your study material so classmates can find it in the library.</p></a>
<a href="/requests"><svg viewBox="0 0 24 24"><path d="M3 4h18v13H9l-6 4zM8 9h8m-8 4h5"/></svg><h3>Request material <svg><use href="#out"/></svg></h3><p>Missing a paper or a set of notes? Ask for it on the request board.</p></a>
</div></section></main>
<footer><a className="brand" href="#home"><svg><use href="#logo"/></svg>CampusHub</a><div><a href="/dashboard">Dashboard</a><a href="/login">Log in</a><a href="/register">Create account</a></div><small>© {new Date().getFullYear()} CampusHub. All rights reserved.</small></footer>
</div>
}
