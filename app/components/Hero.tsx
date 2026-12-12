import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../content/site";
import Robot from "./robot/Robot";
import SkyControls from "./SkyControls";
import Atmosphere from "./Atmosphere";

export function Socials() {
  return <div className="socials">
    <a href={profile.github} aria-label="GitHub" target="_blank" rel="noreferrer"><Github /></a>
    <a href={profile.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer"><Linkedin /></a>
    <a href={`mailto:${profile.email}`} aria-label="Email Sai"><Mail /></a>
  </div>;
}

export default function Hero() {
  return (
    <section className="sky" aria-label="Introduction" id="home">
      <Atmosphere/>
      <div className="hero wrap" id="hero">
        <div className="intro">
          <p className="hello">Hey, I’m</p>
          <h1 aria-label={profile.shortName}>
            <span className="first-name">Sai<svg viewBox="0 0 57 53" fill="none" aria-hidden="true">
              <path d="M7 25L11 4M22 31L39 12M29 45L53 42" stroke="currentColor" strokeWidth="7" strokeLinecap="round"/>
            </svg></span>{" "}Amar<span className="ty">t</span>ya<span className="period" aria-hidden="true" />
          </h1>
          <p className="bio">IB student and <strong>Software Engineer</strong>{" "}<br/>@ <a href="#aside">Aside (YC F25)</a>, building the future.</p>
          <div className="actions">
            <a className="solid" href="#stories">Explore my story <ArrowDown size={19} /></a>
            <Socials/>
          </div>
        </div>
        <div className="flight">
          <span className="spark s1"/><span className="spark s2"/><span className="spark s3"/><span className="spark s4"/>
          <Robot/>
        </div>
      </div>
      <SkyControls />
    </section>
  );
}
