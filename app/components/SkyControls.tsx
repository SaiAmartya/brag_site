"use client";

import { MapPin, Mouse } from "lucide-react";
import { useEffect, useState } from "react";

const clock = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Toronto", hour: "numeric", minute: "2-digit", hour12: true,
});

export default function SkyControls() {
  const [time, setTime] = useState("");
  useEffect(() => {
    function tick() { setTime(clock.format(new Date()).replace(/\./g, "").toUpperCase()); }
    tick();
    const id = setInterval(tick, 10000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="sky-controls wrap">
      <a href="#stories" className="scroll"><Mouse size={20} strokeWidth={1.7}/> Scroll to explore</a>
      <div className="local"><MapPin size={17}/> Kitchener, ON {time && <><span>·</span> {time}</>}</div>
    </div>
  );
}
