"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { photos } from "../content/site";
import { useSwipe } from "./useSwipe";

export default function FblaFeature() {
  const [index, setIndex] = useState(0);
  const turn = (step: number) => setIndex(i => (i + photos.length + step) % photos.length);
  const swipe = useSwipe(turn);
  return <div className="album" data-parallax="" role="region" aria-label="Photo album">
    <div className="prints" {...swipe}>
      {photos.map((photo, i) => {
        const layer = (i - index + photos.length) % photos.length;
        return <figure key={photo.src} className={`layer-${layer}`} aria-hidden={layer !== 0}>
          <div className={`photo photo-${i}`}>
            <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 800px) 76vw, 440px" quality={80}/>
          </div>
          <figcaption>{photo.caption}</figcaption>
        </figure>;
      })}
    </div>
    <div className="photo-controls">
      <button className="round" aria-label="Previous photo" onClick={() => turn(-1)}><ArrowLeft size={20}/></button>
      <span aria-live="polite" aria-atomic="true">
        {index + 1} / {photos.length}
        <span className="sr-only"> · {photos[index].caption}</span>
      </span>
      <button className="round" aria-label="Next photo" onClick={() => turn(1)}><ArrowRight size={20}/></button>
    </div>
  </div>;
}
