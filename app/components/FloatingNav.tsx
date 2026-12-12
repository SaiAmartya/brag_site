"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { Fragment, useEffect, useRef, useState } from "react";
import { PaperPlane } from "./FlightPath";

const links = ["Home", "Stories", "Timeline", "About"];
const stops = [
  ["aside", "Aside"],
  ["work", "E-commerce"],
  ["ventures", "Student ventures"],
  ["fbla", "FBLA"],
];

export function Signature() {
  return <svg width="81" height="56" viewBox="0 0 81 56" fill="none" aria-hidden="true">
    <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path strokeWidth="4.6" d="M39 12C56 -4 12 7 9 21c-2 9 31-2 27 9C32 41 -7 48 7 35c4-4 21-10 27-11"/>
      <path strokeWidth="4" d="M52 25c3-9-15 0-14 8 1 7 14-9 16-13-8 20 6 8 12-2-12 24 10 5 12 3M68 10l2-3"/>
      <path strokeWidth="3.1" d="M18 50C34 42 63 35 76 36"/>
    </g>
  </svg>;
}

export default function FloatingNav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [stop, setStop] = useState(0);
  const [sticky, setSticky] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    function dismiss(e: PointerEvent) {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);
  useEffect(() => {
    const sections = links.map(link => document.getElementById(link.toLowerCase()));
    const stories = stops.map(([id]) => document.getElementById(id));
    function update() {
      setSticky(scrollY > 36);
      const current = sections.filter(el => el && el.getBoundingClientRect().top <= innerHeight / 3).pop();
      if (current) setActive(current.id);
      if (current?.id === "stories") {
        const passed = stories.filter(el => el && el.getBoundingClientRect().top <= innerHeight / 2);
        setStop(Math.max(0, passed.length - 1));
      }
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <>
      <header ref={header} className={`header${sticky ? " sticky-header" : ""}${open ? " open" : ""}`}
        onKeyDown={e => {
          if (e.key === "Escape" && open) { setOpen(false); toggle.current?.focus(); }
        }}
        onBlur={e => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
        <div className="nav-wrap wrap">
          <a href="#home" className="brand" onClick={() => setOpen(false)} aria-label="Sai Amartya, home"><Signature /></a>
          <button ref={toggle} className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}
            aria-controls="nav" onClick={() => setOpen(!open)}>
            {open ? <X/> : <Menu/>}
          </button>
          <nav aria-label="Main" id="nav">
            {links.map(link => <Fragment key={link}>
              <a href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)}
                aria-current={active === link.toLowerCase() ? "location" : undefined}>{link}</a>
              {link === "Stories" && <div className="mobile-stops">
                {stops.map(([id, name]) => <a href={`#${id}`} key={id} onClick={() => setOpen(false)}>
                  <span aria-hidden="true">↳</span>{name}
                </a>)}
              </div>}
            </Fragment>)}
          </nav>
          <a className="talk" href="#contact" onClick={() => setOpen(false)}>Let’s talk <ArrowUpRight size={18} /></a>
        </div>
      </header>
      {active === "stories" && <nav aria-label="Jump to a story" className="route">
        <svg width="26" height="25" viewBox="209 0 105 78" aria-hidden="true" style={{ transform: `translateY(${stop * 100}%)` }}>
          <PaperPlane/>
        </svg>
        {stops.map(([id, name], i) => <a key={id} href={`#${id}`} aria-label={name} aria-current={stop === i ? "location" : undefined}>
          <span>{name}</span>
        </a>)}
      </nav>}
    </>
  );
}
