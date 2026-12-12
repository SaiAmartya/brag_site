import Image from "next/image";
import { ArrowUpRight, Plus } from "lucide-react";
import { timeline } from "../content/site";
import Benchmarks from "./Benchmarks";

export default function Experience() {
  return <section className="section timeline" id="timeline" aria-labelledby="experience">
    <h2 id="experience">Timeline<span>.</span></h2>
    <div className="events" id="achievements">
      {timeline.map(entry => <details key={entry.id} id={entry.id}>
        <summary>
          <span className="when">{entry.when}</span>
          <strong>{entry.title}</strong>
          <span className="detail">{entry.detail}</span>
          <span className="round"><Plus size={19}/></span>
        </summary>
        <div className="event-body">
          <p>{entry.description}</p>
          {entry.id === "codec" && <Benchmarks/>}
          {entry.id === "mechmania" && <Image src="/competition-robots.webp" width={360} height={480} unoptimized
            alt="A close look at the wiring and electronics of the MechMania robots on the workbench."/>}
          {entry.href && <a className="text-link" href={entry.href} target={entry.href.startsWith("#") ? undefined : "_blank"} rel="noreferrer">{entry.link}<ArrowUpRight size={18}/></a>}
        </div>
      </details>)}
    </div>
  </section>;
}
