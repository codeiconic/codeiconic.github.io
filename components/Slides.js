"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Slides({ images }) {
  const [i, setI] = useState(0);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true); // the other photos start downloading once the first is on screen, so each change is instant
    const t = setInterval(() => setI(n => (n + 1) % images.length), 4500);
    return () => clearInterval(t);
  }, [images.length]);
  return (
    <div className="slides">
      {images.map((src, k) => (k === 0 || (ready && [0, 1, images.length - 1].includes((k - i + images.length) % images.length))) && (
        <Image key={src} src={src} alt={k === 0 ? "Women at a code:iconic event" : ""} fill sizes="100vw" quality={65}
          priority={k === 0} loading={k === 0 ? undefined : "eager"} className={k === i ? "on" : ""} />
      ))}
    </div>
  );
}
