import { getEvents, past, pretty, imgSrc } from "@/lib/events";
import { blocks } from "@/lib/collage";
import Photo from "@/components/Photo";

export const revalidate = 300;
export const metadata = { description: "Photos from past code:iconic events." };

// photos named "...-wide" get a full-width banner above the collage
const wide = p => /-wide\.\w+$/.test(p);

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
              {photos.length ? (
                <div className="collage">
                  {photos.filter(wide).map(p => <div key={p} className="frame wide"><Photo src={imgSrc(p)} alt={`${e.title} photo`} sizes="(max-width: 760px) 100vw, 66rem" /></div>)}
                  {blocks(photos.filter(p => !wide(p))).map((block, i) => (
                    <div key={i} className={`block n${block.length}`}>
                      {block.map((p, k) => <div key={p} className={/-card\.\w+$/.test(p) ? "frame text" : "frame"}><Photo src={imgSrc(p)} alt={`${e.title} photo`} sizes={k ? "(max-width: 760px) 50vw, 17rem" : "(max-width: 760px) 100vw, 33rem"} /></div>)}
                    </div>
                  ))}
                </div>
              ) : <div className="frame empty">Photos coming soon</div>}
            </article>
          );
        })}
      </div>
    </div>
  );
}
