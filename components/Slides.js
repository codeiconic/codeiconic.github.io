"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Slides({ images }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => { if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true); }, []);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI(n => (n + 1) % images.length), 5500);
    return () => clearInterval(t);
  }, [paused, images.length]);
  // Only the current and next photo are ever in the page, so the first load fetches two, not six.
  const near = [i, (i + 1) % images.length];
  return (
    <>
      <div className="slides">
        {images.map((src, k) => near.includes(k) || k === (i - 1 + images.length) % images.length ? (
          <Image key={src} src={src} alt={k === 0 ? "Women at a code:iconic event" : ""} fill sizes="100vw" priority={k === 0} className={k === i ? "on" : ""} />
        ) : null)}
      </div>
      <button className="btn pause" onClick={() => setPaused(p => !p)}>{paused ? "Play slideshow" : "Pause slideshow"}</button>
    </>
  );
}
