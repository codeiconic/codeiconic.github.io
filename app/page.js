import Link from "next/link";
import Image from "next/image";
import C from "@/lib/config";
import { getEvents, upcoming, past, nextEvent, startOf, pretty, imgSrc, safeUrl } from "@/lib/events";
import { whatsapp } from "@/lib/links";
import Slides from "@/components/Slides";
import Countdown from "@/components/Countdown";
import EventRow from "@/components/EventRow";
import Photo from "@/components/Photo";

export const revalidate = 300;

// [title, line, photo, page]
const DOORS = [
  ["The Events", "What’s coming up", "/images/slide1.webp", "/events"],
  ["The Archive", "What we’ve made together", "/images/archive/crochet.webp", "/archive"],
  ["The Founder", "Jaisu’s story", C.story.photo[0], "/about"]
];

export default async function Home() {
  const events = await getEvents(), up = upcoming(events).slice(0, 4), next = nextEvent(events);
  const moments = past(events).map(e => [e, e.image || e.photoList[0]]).filter(([, p]) => p).slice(0, 4);
  const wa = whatsapp(C.phone, "Hi code:iconic, I'd like to join.");
  return (
    <>
      <section className="hero">
        <Slides images={C.slides} />
        <p className="hero-line">{C.heroTitle.join(" ")}</p>
        <h1 className="wordmark" translate="no">CODE:ICONIC</h1>
      </section>
      <p className="statement">A women&rsquo;s club. {C.cities.join(". ")}.</p>

      <section className="wrap section trio">
        {DOORS.map(([title, line, photo, href]) => (
          <Link key={href} href={href}><h2>{title}</h2><p>{line}</p><Image src={photo} alt="" width={600} height={600} sizes="(max-width: 760px) 100vw, 33vw" /></Link>
        ))}
      </section>

      <section className="wrap section promo" id="events">
        <p className="kicker">{next ? "Next gathering" : "Coming up"}</p>
        <h2>{next ? next.title : "The next date isn’t set yet"}</h2>
        {next
          ? <><p>{pretty(next.date)}{next.time && ` · ${next.time}`}</p><Countdown to={+startOf(next)} /></>
          : <p>Follow <a href={safeUrl(C.instagram)}>{C.instagramHandle}</a> to hear first.</p>}
        <a className="btn solid" href={wa}>Join on WhatsApp</a>
      </section>
      {up.length > 0 && <section className="wrap">{up.map(e => <EventRow key={e.id} e={e} />)}</section>}

      <section className="wrap section">
        <h2 className="title">What we do</h2>
        <ul className="shop">
          {C.pillars.map(([title, line, photo]) => (
            <li key={title}>
              <div className="shot"><Image src={photo} alt={title} width={600} height={750} sizes="(max-width: 760px) 90vw, 25rem" /><Link className="btn solid" href="/join">Join in</Link></div>
              <h3>{title}</h3><p className="meta">{line}</p>
            </li>
          ))}
        </ul>
      </section>

      {moments.length > 0 && <>
        <h2 className="title wrap">Meet. Make. Grow.</h2>
        <div className="tiles">
          {moments.map(([e, p]) => (
            <Link key={e.id} href="/archive"><div className="frame"><Photo src={imgSrc(p)} alt="" sizes="(max-width: 760px) 100vw, 50vw" /></div><span>{e.title}</span></Link>
          ))}
        </div>
      </>}

      <section className="wrap section narrow">
        <h2 className="title">Before your first one</h2>
        {C.faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </section>
    </>
  );
}
