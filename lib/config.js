// Everything you may want to edit lives here. Events live in the Google Sheet.
export default {
  name: "code:iconic",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://codeiconic.co.in"),
  heroTitle: ["Meet women.", "Make things together."],   // [plain line, script accent line]
  lede: "A free women's social club. We meet for crochet, journaling, picnics, brunch and book club. Come to whatever sounds fun.",
  tagline: "Free to join. Come to one event and see how it feels.",
  founderLine: "Jaisu started code:iconic so women would have somewhere to meet, make things and talk. Say hi at the next event.",
  joinTitle: ["Joining is ", "free."],
  joinLine: "Leave your name and number and we'll be in touch about the next event.",
  instagram: "https://instagram.com/code.iconic",
  instagramHandle: "@code.iconic",
  contactName: "Jaya Shree S",
  email: "jayashreesenthilkumar2004@gmail.com",
  phone: "9677514453",     // shown as written; WhatsApp and call links use +91
  city: "Chennai",
  cities: "Chennai, Erode, Hyderabad and Salem",
  cityLine: "Tamil Nadu, India",
  timezone: "Asia/Kolkata",
  // [title, line, photo in images/archive or images/]
  pillars: [
    ["Crochet workshops", "Learn a stitch and make something soft.", "/images/archive/crochet.webp"],
    ["Journaling & vision boards", "Cut, paste and write down what you want next.", "/images/slide3.webp"],
    ["Picnics", "Blankets, snacks and open sky.", "/images/archive/circle-1.webp"],
    ["Brunch", "Long tables and good food.", "/images/slide1.webp"],
    ["Galentine's", "A night out with your best people.", "/images/slide2.webp"],
    ["Book club", "Read, sip and talk it over.", "/images/archive/group-1.webp"]
  ],
  // Home page slideshow photos live in public/images
  slides: [1, 2, 3, 4, 5, 6].map(n => `/images/slide${n}.webp`),
  contactNote: "Questions about an event or about joining? Message Jaisu and she'll reply.",

  // Changes to one event without editing the Sheet. Key: date-title, as in its /events/ address.
  eventFixes: {
    "2026-12-27-vision-board-party-erode": { venue: "Inbaas Bakehouse, Erode", photos: [1, 2, 3, 4].map(n => `erode-${n}${n === 1 ? "-wide" : n === 4 ? "-card" : ""}.webp`) }
  },

  // Google Sheet > File > Share > Publish to web > CSV
  eventsCsv: process.env.EVENTS_CSV_URL || "https://docs.google.com/spreadsheets/d/e/2PACX-1vRJ0JDY3tDtsbVejQI17tjiOvlFl_EyL41-ZJjNhqUY-BFcjrp9rqZIGYzh2xm3n9rcGbTgJ5b1uHwy/pub?output=csv",

  // Google Forms: `action` is the form's .../formResponse URL, `fields` maps our fields to its entry.NNN ids.
  registerForm: { action: "https://docs.google.com/forms/d/e/1FAIpQLSd2PQBLORqpE-TgJrJrn6kV2Yaf5Zgv2z30uUzO0IDJWUzHhA/formResponse",
    fields: { event: "", name: "entry.2092647898", phone: "entry.1932758490", who: "entry.1459549801", goals: "entry.537801908" } },
  // The two questions on the registration form besides name and phone. Keys match registerForm.fields.
  registerQuestions: [
    ["who", "Describe who you want to be in 2027 (be as specific as you can be)", { rows: 3, maxlength: 1000, required: true }],
    ["goals", "List down your goals (Health, Wealth, Experience, Career, Lifestyle and Mindset)", { rows: 5, maxlength: 1000, required: true }]
  ],
  memberForm: { action: "https://docs.google.com/forms/d/e/1FAIpQLSfWJ9Ootrg3DxA1UAmzwD61qAPnmeibn3cZsTNs1lgaDydjjA/formResponse",
    fields: { message: "entry.438693767", name: "entry.2092647898", email: "entry.997670100", phone: "entry.1932758490" } },

  // Answers use only what the site already says. Edit freely.
  faq: [
    ["Who is it for?", "Women in their 20s in Chennai, Erode, Hyderabad and Salem, whether you work in IT, you're in college or you've just moved to the city."],
    ["I don't know anyone. Can I still come?", "Yes. code:iconic is for women who are still looking for their people."],
    ["Does it cost anything?", "Joining is free. Some events have a price, shown on the event before you register."],
    ["How do I hear about events?", "Join on WhatsApp or with the form, and follow @code.iconic on Instagram."]
  ],
  story: {
    kicker: "Founder",
    title: "Jaisu's Story",
    paragraphs: [
      "I'm Jaisu, founder of code:iconic. I'm an engineer, a student, a designer, a sister, a daughter, a girlfriend and many things every typical Indian woman is, but is rarely appreciated for.",
      "When I moved to Chennai from home, I couldn't find one group of friends who supported my dreams and helped me grow while also having fun. Not in office, not in college. Other communities focused on fun, and that wasn't enough.",
      "So I built code:iconic for women who are iconic: hustling, smart, sexy, ambitious and spontaneous, who want to build their own empire and make the most of life.",
      "Our mission: to bring women together to find like-minded people and grow while having fun.",
      "Our vision: every woman here reaching her highest, hottest self while living her life.",
      "Our theme: don't just have fun. Learn, grow and level up.",
      "Who it's for: women in their 20s in Chennai, Erode, Hyderabad and Salem, whether you're in IT, in college, new to the city or still looking for your people. A space to express yourself and feel heard and loved.",
      "What we hope you do here: find your friend group, share your milestones, try new things and pull each other up."
    ],
    photo: ["/images/jaisu.webp", "Jaisu, founder of code:iconic"],
    quote: "Helping women reach their highest, hottest self while living their life.",
    pair: [["/images/archive/crochet.webp", "Crochet and chats"], ["/images/archive/circle-2.webp", "Proud of what we made"]]
  }
};
