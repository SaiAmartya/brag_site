import AsideArt from "./AsideArt";
import { ArrowRight, ArrowUpRight, Plane } from "lucide-react";
import { profile } from "../content/site";
import FblaFeature from "./FblaFeature";
import FlightPath from "./FlightPath";
import Parcel from "./parcel/Parcel";
import Ventures from "./Ventures";

function Marker({ children }: { children: string }) {
  return <span className="marker">{children}
    <svg viewBox="0 0 200 18" preserveAspectRatio="none" aria-hidden="true">
      <path d="M3 14Q85 -2 197 6Q128 6 82 15" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  </span>;
}

function Source({ href, children }: { href: string; children: string }) {
  return <a className="source" href={href} target="_blank" rel="noreferrer">{children}<ArrowUpRight size={20}/></a>;
}

export default function Stories() {
  return <div id="stories">
    <section id="aside" className="spread aside-story" aria-labelledby="aside-title">
      <div className="prose" id="building">
        <h2 id="aside-title">Achieving AGI <br/>at <Marker>Aside</Marker> <small>(YC F25)</small></h2>
        <p>I build <strong>Context Awareness</strong> at Aside. Even after you’ve closed a dozen tabs, you can ask, “Which paper was I reading when I wrote these notes?”</p>
        <p>When you opt in, Aside builds an encrypted timeline of your work across browser tabs and desktop apps. The timeline stays on your computer, and you choose which sites and apps to leave out.</p>
        <Source href={profile.context}>How Context Awareness works</Source>
      </div>
      <AsideArt/>
    </section>

    <section id="work" className="spread commerce" aria-labelledby="projects">
      <div className="prose">
        <h2 id="projects">I started <br/>with <span className="circled">$50.
          <svg viewBox="0 0 190 104" aria-hidden="true" fill="none" preserveAspectRatio="none">
            <path d="M141 11C83 -6 9 19 6 58C2 101 99 108 157 78C208 52 184 2 89 11" stroke="currentColor" strokeWidth="4.2" strokeLinecap="round"/>
          </svg>
        </span></h2>
        <p>In grade nine, I opened my first Shopify store. I found suppliers, handled orders and filmed product videos. It took about 50 videos to make my first sale.</p>
        <p>Pet products didn’t work out, so I tried squishy animal night lights. One clip of my dog barking at a panda lamp passed 10 million views.</p>
        <dl className="milestones">
          <div><dt>Peak monthly revenue</dt><dd>$10K<span>+</span></dd></div>
          <div><dt>Social impressions</dt><dd>40M<span>+</span></dd></div>
        </dl>
      </div>
      <Parcel/>
    </section>

    <section className="section ventures" id="ventures" aria-labelledby="venture-title">
      <h2 id="venture-title">Built for <span className="rays">students.
        <svg viewBox="0 0 54 49" fill="none" aria-hidden="true">
          <path d="M6 21L12 3M20 30L38 12M27 44L51 41" stroke="currentColor" strokeWidth="5" strokeLinecap="round"/>
        </svg>
      </span></h2>
      <Ventures/>
    </section>

    <section className="flight-home" id="fbla" data-parallax="" aria-labelledby="fbla-title">
      <div className="spread">
        <div className="prose">
          <h2 id="fbla-title">My first <Marker>solo flight.</Marker></h2>
          <p>A top-four finish at Canadian nationals earned me a trip to the FBLA National Leadership Conference in San Antonio. I was representing Canada in Organizational Leadership and travelling alone for the first time.</p>
          <p>I placed fourth. On the flight home, I held the glass trophy up to the window for a photo.</p>
          <Source href={profile.fbla}>View the results</Source>
          <div className="ticket" aria-hidden="true">
            <div className="ticket-info">
              <small><Plane size={16} fill="currentColor"/> Boarding pass <span>Jul 2026</span></small>
              <b>Canada <ArrowRight/> San Antonio</b>
              <small>Sai Amartya <span>FBLA NLC</span></small>
            </div>
            <div className="stub"><i/>NLC 26</div>
          </div>
        </div>
        <FblaFeature/>
        <FlightPath/>
      </div>
    </section>
  </div>;
}
