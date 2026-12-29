import { getEvents, upcoming, monthName } from "@/lib/events";
import EventRow from "@/components/EventRow";

export const revalidate = 300;
export const metadata = { title: "Events", description: "Upcoming code:iconic events in Chennai, Erode, Hyderabad and Salem. Pick a date and register." };

export default async function Events() {
  const up = upcoming(await getEvents());
  const months = Object.entries(Object.groupBy(up, e => monthName(e.date)));
  return (
    <div className="wrap page">
      <h1>Upcoming <em>events</em></h1>
      {months.length ? months.map(([m, list]) => <section key={m}><h2 className="month">{m}</h2>{list.map(e => <EventRow key={e.id} e={e} />)}</section>)
        : <p className="card">No dates yet. Join free and we&rsquo;ll tell you first.</p>}
    </div>
  );
}
