"use client";
import { useEffect, useState } from "react";

export default function Countdown({ to }) {
  const [now, setNow] = useState(null); // empty until mounted, so server and browser HTML match
  useEffect(() => { setNow(Date.now()); const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const s = now === null ? null : Math.max(0, Math.floor((to - now) / 1000));
  const cells = [["Days", s / 86400], ["Hrs", s % 86400 / 3600], ["Min", s % 3600 / 60], ["Sec", s % 60]];
  return (
    <div className="countdown" role="timer">
      {cells.map(([label, v]) => <div key={label}><b>{s === null ? "––" : String(Math.floor(v)).padStart(2, "0")}</b><span>{label}</span></div>)}
    </div>
  );
}
