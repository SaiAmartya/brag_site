"use client";

import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { profile } from "../content/site";
import { Socials } from "./Hero";

export default function Footer() {
  const [notice, setNotice] = useState("");
  const reset = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(reset.current), []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setNotice("Email copied");
    } catch {
      setNotice("Select the email address to copy it");
    }
    clearTimeout(reset.current);
    reset.current = setTimeout(() => setNotice(""), 2500);
  }

  return <footer id="contact">
    <div className="contact-inner">
      <p>Have something in mind?</p>
      <h2>Let’s talk<span>.</span></h2>
      <div className="email">
        <a href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight /></a>
        <button className="round" aria-label="Copy email address" onClick={copy}>
          {notice === "Email copied" ? <Check size={19}/> : <Copy size={19}/>}
        </button>
        <span role="status">{notice}</span>
      </div>
    </div>
    <div className="colophon wrap">
      <span>© {new Date().getFullYear()} {profile.shortName}</span>
      <Socials/>
      <a className="text-link" href="#home">Back to top <ArrowUp size={17}/></a>
    </div>
  </footer>;
}
