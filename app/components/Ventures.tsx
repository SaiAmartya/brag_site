import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { profile } from "../content/site";

function Rocket() {
  return <svg className="mascot" viewBox="0 0 130 160" aria-hidden="true">
    <defs>
      <linearGradient id="hull">
        <stop stopColor="#adbfd4"/><stop offset=".3" stopColor="#fff"/><stop offset=".52" stopColor="#fffaf0"/><stop offset=".86" stopColor="#d9e0ea"/><stop offset="1" stopColor="#899ebe"/>
      </linearGradient>
      <linearGradient id="wing">
        <stop stopColor="#ff531c"/><stop offset=".32" stopColor="#ff9552"/><stop offset=".67" stopColor="#ff6624"/><stop offset="1" stopColor="#cf3509"/>
      </linearGradient>
      <radialGradient id="glass" cx=".28" cy=".19" r=".9">
        <stop stopColor="#81dcff"/><stop offset=".42" stopColor="#307ed9"/><stop offset="1" stopColor="#142965"/>
      </radialGradient>
    </defs>
    <g transform="rotate(29 65 80)" strokeLinejoin="round">
      <path d="M48 118Q48 139 65 158Q82 139 82 118" fill="#ff702b"/>
      <path d="M56 118Q56 131 65 142Q74 131 74 118" fill="#ffe18d"/>
      <path d="M49 107H81L86 123Q65 130 44 123Z" fill="#34497a"/>
      <path d="M41 71Q10 84 14 129Q25 112 49 108L79 108Q104 112 116 129Q120 84 89 71" fill="url(#wing)" stroke="#e94b13" strokeWidth="2"/>
      <path d="M65 6C98 31 106 75 85 111Q65 118 45 111C24 75 32 31 65 6" fill="url(#hull)" stroke="#677ea6" strokeWidth="1.5"/>
      <path d="M65 5Q82 16 91 42Q65 47 39 42Q48 16 65 5" fill="url(#wing)"/>
      <circle cx="65" cy="69" r="18" fill="#324879"/>
      <circle cx="65" cy="68" r="17" fill="url(#hull)"/>
      <circle cx="65" cy="68" r="13" fill="url(#glass)"/>
      <path d="M57 66Q58 61 64 60" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round"/>
      <path d="M65 92Q55 102 65 131Q75 102 65 92" fill="url(#wing)"/>
    </g>
  </svg>;
}

const ventures = [
  {
    key: "tidal", title: "TidalTasks AI", role: "Co-founder & CTO", href: profile.tidal,
    image: "/ventures/tidaltasks.webp", alt: "TidalTasks on Android with assignments, deadlines and a personalized daily plan.",
    copy: "I led development of an AI planner that turns deadlines into study sessions. Friends could even block each other’s distracting apps. We launched on web and Android and reached hundreds of students.",
  },
  {
    key: "agency", title: "High Agency", role: "Co-founder · Technology & outreach", href: profile.agency,
    image: "/ventures/high-agency-home.jpg", alt: "The original High Agency landing page inviting teenagers to apply to its first cohort.",
    copy: "I helped start a free mentorship program that paired teenagers with people working in the fields they wanted to enter. I built the first platform and helped recruit hundreds of applicants for 50 spots.",
  },
];

export default function Ventures() {
  return <div className="venture-pair">
    {ventures.map(v => <article key={v.key} className={`venture ${v.key}`}>
      <a href={v.href} target="_blank" rel="noreferrer" aria-label={`Visit ${v.title}`}>
        <div className="showcase" data-parallax="">
          <div className="window">
            <div aria-hidden="true"><i/><i/><i/></div>
            <Image src={v.image} width={1600} height={1000} unoptimized alt={v.alt}/>
          </div>
          {v.key === "tidal" ? <Image className="mascot" src="/ventures/kai.svg" alt="" width={180} height={180}/> : <Rocket/>}
        </div>
        <h3>{v.title} <ArrowUpRight strokeWidth={2.3}/></h3>
      </a>
      <div className="venture-role">{v.role}</div>
      <p>{v.copy}</p>
    </article>)}
  </div>;
}
