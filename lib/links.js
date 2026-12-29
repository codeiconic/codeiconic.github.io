export const phoneDigits = p => "91" + String(p).replace(/\D/g, "").slice(-10); // India numbers
export const whatsapp = (p, text = "Hi code:iconic") => `https://wa.me/${phoneDigits(p)}?text=${encodeURIComponent(text)}`;
