// Validation and Google Forms posting. Runs on the server, so the browser is never trusted.
import C from "./config.js";
import { isName, isEmail, isAbout, mobile } from "./rules.js";

const text = (data, k, max) => String(data.get(k) || "").trim().replace(/[ \t]+/g, " ").slice(0, max);

export function memberValues(data) {
  const v = { name: text(data, "name", 60), email: text(data, "email", 200).toLowerCase(), phone: mobile(text(data, "phone", 20)), city: text(data, "city", 40), message: text(data, "message", 500) };
  return isName(v.name) && isEmail(v.email) && v.phone && C.cities.includes(v.city) && isAbout(v.message) ? v : null;
}

export function registerValues(data, event) {
  const v = { event: `${event.title}, ${event.date}`, name: text(data, "name", 60), phone: mobile(text(data, "phone", 20)), city: text(data, "city", 40) };
  if (/vision/i.test(event.title)) for (const [k] of C.registerQuestions) {
    v[k] = text(data, k, 1000);
    if (!isAbout(v[k])) return null;
  }
  return isName(v.name) && v.phone && C.cities.includes(v.city) ? v : null;
}

export async function postToForm(cfg, values) {
  const body = new URLSearchParams();
  for (const [k, entry] of Object.entries(cfg.fields)) if (entry && k in values) body.append(entry, values[k]);
  const res = await fetch(cfg.action, { method: "POST", body, cache: "no-store" });
  if (!res.ok) throw new Error(`google form: ${res.status}`);
}
