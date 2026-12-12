"use client";

import { useState } from "react";

const trials = [
  { label: "75s clip", base: 33.9, codec: 6.5, unit: "MB", note: "One 1080p VIRAT clip at CRF 22. Saliency-weighted PSNR fell from 37.44 to 34.76 dB." },
  { label: "20 clips · CRF 22", base: 256.4, codec: 213.4, unit: "KB", note: "Average file size across 20 test clips at CRF 22." },
  { label: "20 clips · CRF 28", base: 134.2, codec: 118.4, unit: "KB", note: "Average file size across the same 20 clips at CRF 28." },
];

export default function Benchmarks() {
  const [index, setIndex] = useState(0);
  const { base, codec, unit, note } = trials[index];
  return <div className="bench">
    <div className="screen-select" role="group" aria-label="Compare file sizes">
      {trials.map(({ label }, i) => <button key={label} aria-pressed={i === index} onClick={() => setIndex(i)}>{label}</button>)}
    </div>
    <div aria-live="polite" aria-atomic="true">
      <div className="file-size">H.265 <i/>{base} {unit}</div>
      <div className="file-size">Our codec <i style={{width: codec / base * 100 + "%"}}/>{codec} {unit}</div>
      <small>{note}</small>
    </div>
  </div>;
}
