/* Home, top to bottom: hero · what we do · what's on (with a countdown) · founder · join · Instagram. Events refresh themselves. */
import C from "../config.js?v=20261215191358";
import { h } from "../lib/dom.js?v=20261215191358";
import { loadEvents, peekEvents, upcoming, nextEvent, eventRow } from "../lib/events.js?v=20261215191358";
import { hero } from "../components/hero.js?v=20261215191358";
import * as P from "../components/parts.js?v=20261215191358";

const section = (cls, ...kids) => h("section", { class: "wrap section " + cls }, ...kids);
const head = (a, b, ...more) => h("div", { class: "section-head" }, h("h2", null, a, h("em", null, b)), ...more);

export default async function home(main) {
  let events = [], failed = false;
  try { events = await loadEvents(); } catch { failed = true; }
  main.className = "";

  hero();
  const list = h("div"), next = P.nextUp();
  const paint = () => {
    const up = upcoming(events).slice(0, 4);
    list.replaceChildren(...up.map(eventRow));
    if (!up.length) list.append(h("p", { class: "note" }, failed ? "We couldn't load events right now. Please refresh in a moment." : "The next dates aren't set yet. Follow us on Instagram to hear first."));
    next.update(nextEvent(events));
  };
  paint();

  main.append(
    section("", head("What we ", "do"),
      h("ul", { class: "pillars" }, C.pillars.map(([t, line, photo]) => h("li", null, h("img", { src: photo, alt: t, loading: "lazy", width: 600, height: 450 }), h("h3", null, t), h("p", null, line))))),
    section("", h("div", { id: "events" }), head("What's ", "on", h("a", { class: "btn ghost", href: "calendar.html" }, "All events")), next.box, list),
    section("", P.founder()),
    h("div", { class: "wrap" }, h("section", { class: "band" },
      h("div", null, h("h2", null, C.joinTitle[0], h("em", null, C.joinTitle[1])), h("p", { class: "lead" }, C.joinLine), h("a", { class: "btn", href: "membership.html" }, "Join free")))),
    section("", P.instaCard()));

  // Re-read the sheet every 5 minutes (and when the tab returns); re-check the clock every 30 seconds.
  const refresh = async () => { try { events = await loadEvents(true); failed = false; paint(); } catch { /* keep what we have */ } };
  setInterval(refresh, 5 * 60e3); setInterval(paint, 30e3);
  addEventListener("events-updated", () => { events = peekEvents(); paint(); });
  document.addEventListener("visibilitychange", () => { if (!document.hidden) refresh(); });
}
