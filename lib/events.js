// Events come from the published Google Sheet (CSV). Server only; cached and refreshed every 5 minutes.
import C from "./config.js";

export function parseCSV(t) {
  const rows = []; let r = [], f = "", q = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (q) { if (c === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true;
    else if (c === ",") { r.push(f); f = ""; }
    else if (c === "\n" || c === "\r") { if (c === "\r" && t[i + 1] === "\n") i++; r.push(f); f = ""; rows.push(r); r = []; }
    else f += c;
  }
  if (f !== "" || r.length) { r.push(f); rows.push(r); }
  return rows;
}

function normDate(s = "") {
  s = s.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  const m = s.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/); // day first
  return m ? `${m[3]}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}` : "";
}

export function parseEvents(text) {
  const [head = [], ...rows] = parseCSV(text);
  const keys = head.map(k => k.trim().toLowerCase());
  return rows.map(r => {
    const e = Object.fromEntries(keys.map((k, i) => [k, (r[i] || "").trim()]));
    e.date = normDate(e.date);
    e.photoList = (e.photos || "").split(",").map(x => x.trim()).filter(Boolean);
    e.id = `${e.date}-${e.title || ""}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    return Object.assign(e, C.eventFixes[e.id], C.eventFixes[e.id]?.photos && { photoList: C.eventFixes[e.id].photos });
  }).filter(e => e.title && e.date && /^(true|yes|1)$/i.test(e.published));
}

export async function getEvents() {
  try {
    const res = await fetch(C.eventsCsv, { next: { revalidate: 300 } });
    if (!res.ok) throw new Error(`events sheet: ${res.status}`);
    return parseEvents(await res.text());
  } catch (err) {
    // At build time, ship an empty list. Later, throw so Next keeps serving the last good page.
    if (process.env.NEXT_PHASE === "phase-production-build") return [];
    throw err;
  }
}

export const todayISO = () => new Intl.DateTimeFormat("en-CA", { timeZone: C.timezone }).format(new Date());
export const upcoming = evs => evs.filter(e => e.date >= todayISO()).sort((a, b) => a.date.localeCompare(b.date));
export const past = evs => evs.filter(e => e.date < todayISO()).sort((a, b) => b.date.localeCompare(a.date));

// "2:30 PM - 4:00 PM" -> Date in IST
export function startOf(e) {
  const m = (e.time || "").match(/(\d{1,2})(?::(\d{2}))?\s*(AM|PM)/i);
  const hh = m ? +m[1] % 12 + (/pm/i.test(m[3]) ? 12 : 0) : 9, mm = m ? +(m[2] || 0) : 0;
  return new Date(`${e.date}T${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}:00+05:30`);
}
export const nextEvent = evs => evs.filter(e => startOf(e) > Date.now()).sort((a, b) => startOf(a) - startOf(b))[0] || null;

const fmt = (iso, o) => new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { ...o, timeZone: "UTC" });
export const pretty = iso => fmt(iso, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
export const monthName = iso => fmt(iso, { month: "long", year: "numeric" });
export const dayMon = iso => [fmt(iso, { day: "2-digit" }), fmt(iso, { month: "short" })];

export const imgSrc = n => !n ? "" : /^https?:\/\//i.test(n) ? n : "/images/events/" + encodeURIComponent(n);
export const safeUrl = u => /^https?:\/\//i.test((u || "").trim()) ? u.trim() : "";

export function calendarUrl(e) {
  const stamp = d => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
  const start = startOf(e), end = new Date(+start + 2 * 36e5); // ponytail: assumes 2 hours; parse the end time if that bites
  return "https://calendar.google.com/calendar/render?" + new URLSearchParams({ action: "TEMPLATE", text: `code:iconic: ${e.title}`, dates: `${stamp(start)}/${stamp(end)}`, location: e.venue || C.city });
}
