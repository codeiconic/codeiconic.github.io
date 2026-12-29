// Field rules, shared by the browser (input attributes) and the server (lib/forms.js).
export const NAME = { pattern: "\\p{L}[\\p{L}\\p{M} .'\\-]{1,59}", maxLength: 60, title: "Letters only, at least 2" };
export const PHONE = { pattern: "(\\+?91[ \\-]?|0)?[6-9]([ \\-]?[0-9]){9}", maxLength: 17, title: "A 10-digit Indian mobile number" };
export const EMAIL = { pattern: "[^@\\s]+@[^@\\s]+\\.[A-Za-z]{2,}", maxLength: 200, title: "An email like name@example.com" };
export const ABOUT = { minLength: 10, title: "At least 10 characters, in words" };

const full = r => new RegExp(`^(?:${r.pattern})$`, "u");
export const isName = s => full(NAME).test(s);
export const isEmail = s => full(EMAIL).test(s);
// "+91 98765-43210" -> "9876543210"; "" if it isn't a real-looking mobile number
export const mobile = s => { const d = full(PHONE).test(s) ? s.replace(/\D/g, "").slice(-10) : ""; return /^(\d)\1+$/.test(d) ? "" : d; };
// two words or more, so "aaaaaaaaaa" or "1234567890" don't pass
export const isAbout = s => s.length >= ABOUT.minLength && (s.match(/\p{L}{2,}/gu) || []).length >= 2;
