"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SITE } from "@/lib/site";

const links = [["/","Home"],["/wordle","Wordle"],["/word-search","Word Search"],["/about","About"],["/settings","Settings"]];
export default function Shell({children}:{children:React.ReactNode}){
  const path=usePathname(); const [open,setOpen]=useState(false);
  return <div className="app-shell">
    <a className="skip-link" href="#main">Skip to main content</a>
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand" aria-label="Phoneme Classroom Builder home">
          <span className="brand-mark" aria-hidden="true">/θ/</span>
          <span><strong>{SITE.appName}</strong><small>{SITE.title}</small></span>
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {links.map(([href,label])=><Link key={href} href={href} className={path===href?"active":""}>{label}</Link>)}
        </nav>
        <button className="menu-button" onClick={()=>setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label="Toggle navigation menu"><span aria-hidden="true">☰</span></button>
      </div>
      {open && <nav id="mobile-nav" className="mobile-nav" aria-label="Compact navigation">{links.map(([href,label])=><Link key={href} href={href} onClick={()=>setOpen(false)} className={path===href?"active":""}>{label}</Link>)}</nav>}
    </header>
    <main id="main">{children}</main>
    <footer className="site-footer"><div><strong>{SITE.studentName}</strong> · {SITE.studentNumber}</div><div>Assessment 1 · Frontend only · Phoneme classroom activity builder</div></footer>
  </div>
}
