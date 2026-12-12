// A folded glider with a stitched trail, repeated at the start and end of the page.
export default function FlightPath() {
  return <svg className="flight-path" viewBox="0 0 315 146" fill="none" aria-hidden="true">
    <path className="flight-trail" d="M4 101C58 152 160 159 166 103C172 53 111 55 115 94C121 145 207 111 254 44" stroke="currentColor" strokeWidth="2.1" strokeDasharray="6 9" strokeLinecap="round"/>
    <g className="glider"><PaperPlane/></g>
  </svg>;
}

export function PaperPlane() {
  return <g fill="none">
    <path d="M213 24L310 3L258 73L245 44Z" fill="#FF7535"/>
    <path d="M213 24L310 3L245 44Z" fill="#FFA258"/>
    <path d="M245 44L310 3L242 60Z" fill="#C74016"/>
    <path d="M242 60L250 46L266 50Z" fill="#992E12"/>
    <path d="M250 46L310 3L274 75Z" fill="#FF7122"/>
    <path d="M250 46L310 3L275 75Z" stroke="#FFC175" strokeWidth="1" strokeLinejoin="round"/>
    <path d="M213 24L310 3" stroke="#FFD2A3" strokeWidth="1.3"/>
  </g>;
}
