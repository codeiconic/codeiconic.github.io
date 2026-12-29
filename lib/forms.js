// Validation and Google Forms posting. Runs on the server, so the browser is never trusted.
import C from "./config.js";

const PHONE = /^\+?[0-9][0-9 \-]{8,17}[0-9]$/, EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const text = (data, k, max) => String(data.get(k) || "").trim().slice(0, max);

export function memberValues(data) {
  const v = { name: text(data, "name", 100), email: text(data, "email", 200).toLowerCase(), phone: text(data, "phone", 20), message: text(data, "message", 500) };
  return v.name.length >= 2 && EMAIL.test(v.email) && PHONE.test(v.phone) && v.message.length >= 10 ? v : null;
}

export function registerValues(data, event) {
  const v = { name: text(data, "name", 100), phone: text(data, "phone", 20), who: "Not asked", goals: "Not asked" };
  if (/vision/i.test(event.title)) for (const [k] of C.registerQuestions) {
    v[k] = text(data, k, 1000);
    if (v[k].length < 2) return null;
  }
  if (v.name.length < 2 || !PHONE.test(v.phone)) return null;
  // The Google Form has no Event question yet, so the event name travels inside the first answer.
  v.who = `[${event.title}, ${event.date}] ${v.who}`;
  return v;
}

export async function postToForm(cfg, values) {
  const body = new URLSearchParams();
  for (const [k, entry] of Object.entries(cfg.fields)) if (entry && k in values) body.append(entry, values[k]);
  const res = await fetch(cfg.action, { method: "POST", body, cache: "no-store" });
  if (!res.ok) throw new Error(`google form: ${res.status}`);
}
