import Link from "next/link";
import Image from "next/image";
import C from "@/lib/config";
import { getEvents, upcoming, nextEvent, startOf, pretty, safeUrl } from "@/lib/events";
import { whatsapp } from "@/lib/links";
import Slides from "@/components/Slides";
import Countdown from "@/components/Countdown";
import EventRow from "@/components/EventRow";

export const revalidate = 300;

export default async function Home() {
  const events = await getEvents(), up = upcoming(events).slice(0, 4), next = nextEvent(events);
  const wa = whatsapp(C.phone, "Hi code:iconic, I'd like to join.");
  return (
    <>
      <section className="hero">
        <Slides images={C.slides} />
        <div className="wrap hero-in">
          <h1 className="wordmark" translate="no">CODE<i>:</i>ICONIC</h1>
          <p className="motto">{C.heroTitle[0]} <em>{C.heroTitle[1]}</em></p>
          <div className="actions"><a className="btn solid" href={wa}>Join on WhatsApp</a><a className="btn" href="#events">See what&rsquo;s on</a></div>
        </div>
        <ul className="cities" aria-label="Where we meet">{C.cities.map(c => <li key={c}>{c}</li>)}</ul>
      </section>

      <section className="wrap section" id="events">
        <div className="head"><h2>What&rsquo;s <em>on</em></h2><Link className="btn" href="/events">All events</Link></div>
        {next && <div className="card next"><div><p className="kicker">Next gathering</p><h3>{next.title}</h3><p className="meta">{pretty(next.date)}{next.time && ` · ${next.time}`}</p></div><Countdown to={+startOf(next)} /></div>}
        {up.length ? up.map(e => <EventRow key={e.id} e={e} />) : <p className="card">The next dates aren&rsquo;t set yet. Follow <a href={safeUrl(C.instagram)}>{C.instagramHandle}</a> to hear first.</p>}
      </section>

      <section className="wrap section">
        <div className="head"><h2>What we <em>do</em></h2></div>
        <ul className="grid">
          {C.pillars.map(([title, line, photo]) => (
            <li key={title}><Image src={photo} alt={title} width={600} height={450} sizes="(max-width: 760px) 50vw, 33vw" /><h3>{title}</h3><p className="meta">{line}</p></li>
          ))}
        </ul>
      </section>

      <section className="wrap section split">
        <Image src={C.story.photo[0]} alt={C.story.photo[1]} width={800} height={1000} sizes="(max-width: 760px) 100vw, 40vw" />
        <div><h2>Meet <em>Jaisu</em></h2><p className="lead">{C.founderLine}</p><Link className="btn" href="/about">Read her story</Link></div>
      </section>

      <section className="wrap section narrow">
        <div className="head"><h2>Before your <em>first one</em></h2></div>
        {C.faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </section>

      <section className="wrap section">
        <div className="band">
          <h2>{C.joinTitle[0]}<em>{C.joinTitle[1]}</em></h2>
          <p>Say hi on WhatsApp, or leave your details and we&rsquo;ll be in touch about the next event.</p>
          <div className="actions"><a className="btn solid" href={wa}>Join on WhatsApp</a><Link className="btn" href="/join">Use the form</Link></div>
        </div>
      </section>
    </>
  );
}
