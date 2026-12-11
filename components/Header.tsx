'use client';
import { useState } from 'react';
import { ArrowUpRight, Compass, Globe2, MapPin, Menu, X } from 'lucide-react';
import { copy, Language } from '@/lib/content';
export default function Header({ language, setLanguage }: { language: Language; setLanguage: (l: Language) => void }) {
 const [open,setOpen]=useState(false); const t=copy[language];
 const links=[[t.home,'#home'],[t.explore,'#explore'],[t.listings,'#categories'],[t.about,'#about'],[t.contact,'#contact']];
 return <><div className="topbar"><div className="container topbar-inner"><span><MapPin size={14}/>{t.top}</span><span className="top-right">{t.location} <span>✦</span></span></div></div>
 <header className="header"><div className="container nav"><a className="brand" href="#home" aria-label="Explore Bhola"><span className="brand-icon"><Compass size={26}/></span><span><strong>explore<span>bhola</span></strong><small>{t.brandLine}</small></span></a>
 <nav className={'nav-links '+(open?'is-open':'')} aria-label="Main navigation">{links.map(([label,href])=><a key={href} href={href} onClick={()=>setOpen(false)}>{label}</a>)}<a className="mobile-business" href="#contact" onClick={()=>setOpen(false)}>{t.business} <ArrowUpRight size={15}/></a></nav>
 <div className="nav-actions"><button className="language" onClick={()=>setLanguage(language==='en'?'bn':'en')} aria-label="Switch language"><Globe2 size={17}/><span>{language==='en'?'বাংলা':'English'}</span></button><a className="business" href="#contact">{t.business}<ArrowUpRight size={15}/></a><button className="menu-button" aria-label={open?t.close:t.menu} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div></div></header></>;
}
