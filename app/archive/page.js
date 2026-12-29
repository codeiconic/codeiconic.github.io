import { getEvents, past, pretty, imgSrc } from "@/lib/events";
import Photo from "@/components/Photo";

export const revalidate = 300;
export const metadata = { title: "Archive", description: "Photos from past code:iconic events." };

// photos named "...-wide" take a full row
const wide = p => /-wide\.\w+$/.test(p);
const cols = n => n <= 5 ? n : n % 3 ? 4 : 3;

export default async function Archive() {
  const events = past(await getEvents());
  return (
    <div className="wrap page">
      <h1>The <em>archive</em></h1>
      {!events.length && <p className="card">No past events yet.</p>}
      <div className="archive">
        {events.map(e => {
          const photos = [...new Set([e.image, ...e.photoList].filter(Boolean))];
          return (
            <article key={e.id} className={`card past${photos.length ? "" : " soon"}`}>
              <h2>{e.title}</h2>
              <p className="meta">{pretty(e.date)}{e.venue && ` · ${e.venue}`}</p>
              {e.description && <p>{e.description}</p>}
              {photos.length
                ? <div className="gallery" style={{ "--cols": cols(photos.filter(p => !wide(p)).length) }}>{photos.map(p => <div key={p} className={wide(p) ? "frame wide" : "frame"}><Photo src={imgSrc(p)} alt={`${e.title} photo`} sizes="(max-width: 760px) 50vw, 22rem" /></div>)}</div>
                : <div className="frame empty">Photos coming soon</div>}
            </article>
          );
        })}
      </div>
    </div>
  );
}
