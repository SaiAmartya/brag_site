"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { mountParcel } from "./scene";

export default function Parcel() {
  const ref = useRef<HTMLCanvasElement>(null);
  const scene = useRef<ReturnType<typeof mountParcel> | null>(null);
  const [open, setOpen] = useState(false);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const canvas = ref.current!;
    let stopped = false;
    function release() {
      scene.current?.dispose();
      scene.current = null;
    }
    async function mount() {
      try {
        const { mountParcel } = await import("./scene");
        if (stopped || scene.current || !canvas.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "low-power" })) return;
        scene.current = mountParcel(canvas, () => setLive(true));
      } catch {
        setLive(false);
      }
    }
    function lost(event: Event) {
      event.preventDefault();
      release();
      setLive(false);
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      mount();
    }, { rootMargin: "280px" });
    observer.observe(canvas);
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", mount);
    return () => {
      stopped = true;
      observer.disconnect();
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", mount);
      release();
    };
  }, []);

  return <div className="delivery" data-parallax="" data-open={open}>
    <i className="cloud-wisp wisp-one"/><i className="cloud-wisp wisp-two"/>
    <button className="airdrop" aria-label={open ? "Pack the panda lamp back up" : "Unbox the panda lamp"}
      onClick={() => setOpen(v => !v)}>
      <canvas ref={ref} className={live ? "live" : ""} aria-hidden="true"/>
      <span className="shipping-tag">
        <Image src="/ventures/shopify.svg" width={107} height={30} alt="Shopify"/>
      </span>
      <span className="parcel-note" aria-hidden="true">
        <svg viewBox="0 0 80 54" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <path d="M3 48C35 50 68 38 72 5m-13 8 14-9 4 16" />
        </svg>
        {open ? "Pack it up!" : "Unbox me!"}
      </span>
    </button>
  </div>;
}
