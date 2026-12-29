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
  return send(data, C.memberForm, memberValues(data), "Please add your name, a valid email, a phone number and at least 10 characters about you.");
}

export async function register(id, prev, data) {
  const event = (await getEvents()).find(e => e.id === id && e.date >= todayISO());
  if (!event) return { error: "Registration for this event has closed." };
  return send(data, C.registerForm, registerValues(data, event), "Please fill in every field with your name and a valid phone number.");
}
