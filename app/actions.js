"use server";
import C from "@/lib/config";
import { getEvents, todayISO } from "@/lib/events";
import { memberValues, registerValues, postToForm } from "@/lib/forms";

async function send(data, cfg, values, invalid) {
  if (data.get("website")) return { ok: true }; // honeypot: pretend success
  if (!values) return { error: invalid };
  try { await postToForm(cfg, values); return { ok: true }; }
  catch (e) { console.error(e); return { error: "We couldn't send that. Please try again, or message us on WhatsApp." }; }
}

export async function join(prev, data) {
  return send(data, C.memberForm, memberValues(data), "Please check your name (letters only), email, 10-digit mobile number, city and a few words about you.");
}

export async function register(id, prev, data) {
  const event = (await getEvents()).find(e => e.id === id && e.date >= todayISO());
  if (!event) return { error: "Registration for this event has closed." };
  return send(data, C.registerForm, registerValues(data, event), "Please check your name (letters only), 10-digit mobile number, city and answer every question in a few words.");
}
