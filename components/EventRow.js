import Link from "next/link";
import { dayMon, pretty, imgSrc } from "@/lib/events";

export default function EventRow({ e }) {
  const [d, m] = dayMon(e.date);
  return (
    <article className="event">
      <time dateTime={e.date}><b>{d}</b><span>{m}</span></time>
      {/* Sheet posters can be any URL, so a plain img. */}
      <img src={e.image ? imgSrc(e.image) : "/images/archive/table-2.webp"} alt="" width="112" height="112" loading="lazy" />
      <div>
        <h3>{e.title}</h3>
        <p className="meta">{[pretty(e.date), e.time, e.venue, e.price].filter(Boolean).join(" · ")}</p>
      </div>
      <Link className="btn solid" href={`/events/${e.id}`}>Register</Link>
    </article>
  );
}
