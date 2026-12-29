import { getEvents, past, pretty, imgSrc } from "@/lib/events";

export const revalidate = 300;
export const metadata = { title: "Archive", description: "Photos from past code:iconic events." };

export default async function Archive() {
  const events = past(await getEvents());
  return (
    <div className="wrap page">
      <h1>The <em>archive</em></h1>
      {!events.length && <p className="card">No past events yet.</p>}
      {events.map(e => (
        <section key={e.id} className="past">
          <h2>{e.title}</h2>
          <p className="meta">{pretty(e.date)}{e.venue && ` · ${e.venue}`}</p>
          {e.description && <p className="lead">{e.description}</p>}
          <div className="grid">
            {[e.image, ...e.photoList].filter(Boolean).map(p => <img key={p} src={imgSrc(p)} alt={`${e.title} photo`} loading="lazy" />)}
          </div>
        </section>
      ))}
    </div>
  );
}
