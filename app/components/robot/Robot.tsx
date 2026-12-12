"use client";

import { useEffect, useRef, useState } from "react";

export default function Robot() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const canvas = ref.current!;
    const context = canvas.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "low-power" });
    if (!context) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;
    async function restored() {
      try {
        const { mountRobot } = await import("./scene");
        if (!disposed && !cleanup && !context?.isContextLost()) {
          cleanup = mountRobot(canvas, () => setActive(true));
        }
      } catch {
        // Keep the server-rendered poster if the chunk or renderer is unavailable.
        setActive(false);
      }
    }
    function lost(event: Event) {
      event.preventDefault();
      cleanup?.();
      cleanup = undefined;
      setActive(false);
    }
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", restored);
    restored();
    return () => {
      disposed = true;
      cleanup?.();
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", restored);
    };
  }, []);

  return (
    <div className={`robot${active ? " live" : ""}`}>
      <canvas ref={ref} role={active ? "button" : "img"} tabIndex={active ? 0 : -1}
        aria-label={active ? "Spin the flying robot. Drag or use the arrow keys to rotate." : "A smiling robot in a white spacesuit waves hello."} />
      {active && <span className="scribble" aria-hidden="true">
        <svg viewBox="0 0 80 55" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M77 48C43 52 13 36 9 5m-6 14L9 4l14 10" />
        </svg>
        Drag me!
      </span>}
    </div>
  );
}
