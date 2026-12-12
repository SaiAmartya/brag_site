"use client";

import { useEffect, useRef } from "react";
import FlightPath from "./FlightPath";

export default function Atmosphere() {
  const layers = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = layers.current!.parentElement!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const scenes = document.querySelectorAll<HTMLElement>("[data-parallax]");
    const visible = new Set<HTMLElement>();
    let frame = 0;
    let x = 0, y = 0;

    function update() {
      frame = 0;
      if (motion.matches) {
        hero.style.removeProperty("--altitude");
        hero.style.removeProperty("--mx");
        hero.style.removeProperty("--my");
        scenes.forEach(scene => scene.style.removeProperty("--pass"));
        return;
      }

      // Measure the unmoving parents together. The visual layers move independently
      // as the parent crosses the screen, from -1 at entry to +1 at exit.
      const positions = Array.from(visible, scene => {
        const { top, height } = scene.getBoundingClientRect();
        const pass = 1 - 2 * (top + height) / (innerHeight + height);
        return { scene, pass: Math.max(-1, Math.min(1, pass)) };
      });
      hero.style.setProperty("--altitude", Math.min(scrollY, innerHeight) + "px");
      hero.style.setProperty("--mx", x + "px");
      hero.style.setProperty("--my", y + "px");
      for (const { scene, pass } of positions) scene.style.setProperty("--pass", pass.toFixed(4));
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse" || motion.matches || scrollY > innerHeight) return;
      x = (event.clientX / innerWidth - 0.5) * 32;
      y = (event.clientY / innerHeight - 0.5) * 18;
      schedule();
    }
    function scroll() {
      if (!motion.matches && (visible.size || scrollY <= innerHeight + 160)) schedule();
    }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const section = entry.target as HTMLElement;
        if (entry.isIntersecting) visible.add(section);
        else visible.delete(section);
      }
      schedule();
    }, { rootMargin: "180px" });
    scenes.forEach(scene => observer.observe(scene));
    motion.addEventListener("change", schedule);
    window.addEventListener("pointermove", move);
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      motion.removeEventListener("change", schedule);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return <div className="air" aria-hidden="true" ref={layers}>
    <div className="far-clouds"><i/><i/><i/></div>
    <FlightPath/>
    <div className="near-clouds"><i/><i/><i/></div>
  </div>;
}
