import Image from "next/image";
import { MapPin } from "lucide-react";
import { profile } from "../content/site";
import { Socials } from "./Hero";

export default function About() {
  return <section className="spread about" id="about" data-parallax="" aria-labelledby="about-title">
    <div className="prose">
      <h2 id="about-title">About me<span>.</span></h2>
      <p>I’m Sai, a Grade 12 IB student at Cameron Heights in Kitchener, Ontario. I like working on problems I run into myself.</p>
      <p>At school that meant finding time to study between classes and everything else I wanted to do. That’s how I ended up building a planner with other students.</p>
      <p>I’ve also spent three school years helping kids in grades one to three practise reading and get moving with Start2Finish.</p>
      <Socials/>
    </div>
    <figure className="portrait">
      <div className="stamp">
        <Image src={profile.portrait} alt="Sai Amartya with the FBLA glass trophy."
          width={1600} height={1067} quality={80} sizes="(max-width: 800px) 110vw, 660px"/>
        <figcaption><MapPin size={19}/> {profile.location}</figcaption>
      </div>
      <svg viewBox="0 0 210 130" aria-hidden="true" className="postmark">
        <defs><path d="M19 65a46 46 0 1 1 92 0a46 46 0 1 1-92 0" id="post-ring"/></defs>
        <g stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round">
          <circle cx="65" cy="65" r="61"/>
          <circle cx="65" cy="65" r="37"/>
          {[43,58,73,88].map(y => <path key={y} d={`M107 ${y}c40 -24 60 20 99 -3`}/>)}
          <path d="m66 42 6 13 7-4-3 12 11-3-4 7 6 3-16 9 2 5-9-2-10 2 2-5-16-10 5-3-3-7 12 4-3-12 7 4Z"/>
          <path d="M66 82v8"/>
        </g>
        <text fontSize="13.6" letterSpacing="1.65" fill="currentColor" fontWeight="800">
          <textPath href="#post-ring" textLength="288">KITCHENER • ONTARIO • CANADA • </textPath>
        </text>
      </svg>
    </figure>
  </section>;
}
