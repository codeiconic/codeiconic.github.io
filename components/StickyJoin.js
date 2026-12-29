"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// The phone "Join" bar. It steps aside while the page's own join buttons or the form are on screen.
export default function StickyJoin({ href }) {
  const path = usePathname();
  const [hidden, setHidden] = useState(true);
  useEffect(() => {
    const targets = document.querySelectorAll("main .actions, main form"), seen = new Set();
    if (!targets.length) return setHidden(false);
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target));
      setHidden(seen.size > 0);
    });
    targets.forEach(t => io.observe(t));
    return () => io.disconnect();
  }, [path]);
  return <a className="btn solid sticky-join" href={href} hidden={hidden}>Join on WhatsApp</a>;
}
