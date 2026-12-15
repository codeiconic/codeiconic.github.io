// Everything you may want to edit lives here. Events live in the Google Sheet.
export default {
  name: "code:iconic",
  siteUrl: "https://codeiconic.co.in",   // custom domain (GoDaddy DNS -> GitHub Pages); also written to CNAME, sitemap and share tags
  heroTitle: ["Meet women in Chennai.", "Make things together."],   // [plain line, script accent line]
  lede: "code:iconic is a free women's social club in Chennai. We meet for crochet, journaling, picnics, brunch and book club. Join in a minute, then come to whatever sounds fun.",
  tagline: "Free to join. Come to one event and see how it feels.",
  founderLine: "Jaisu started code:iconic so women in Chennai would have somewhere to meet, make things and talk. Say hi at the next event.",
  joinTitle: ["Joining is ", "free."],
  joinLine: "Leave your name and number and we'll be in touch about the next event.",
  instagram: "https://instagram.com/code.iconic",
  instagramHandle: "@code.iconic",
  instagramStats: null,   // e.g. { posts: 12, followers: 340, following: 80 } (hidden until you add real numbers)
  contactName: "Jaya Shree S",
  email: "jayashreesenthilkumar2004@gmail.com",
  phone: "9677514453",     // shown as written; WhatsApp and call links use +91
  city: "Chennai",
  cityLine: "Tamil Nadu, India",
  timezone: "Asia/Kolkata",
  whatTitle: "What we do",
  // [title, line, photo in images/archive or images/]
  pillars: [
    ["Crochet workshops", "Learn a stitch and make something soft.", "images/archive/crochet.webp"],
    ["Journaling & vision boards", "Cut, paste and write down what you want next.", "images/slide3.webp"],
    ["Picnics", "Blankets, snacks and open sky.", "images/archive/circle-1.webp"],
    ["Brunch", "Long tables and good food.", "images/slide1.webp"],
    ["Galentine's", "A night out with your best people.", "images/slide2.webp"],
    ["Book club", "Read, sip and talk it over.", "images/archive/group-1.webp"]
  ],
  // Home page slideshow photos live in /images
  slides: [
    { image: "images/slide1.webp", heading: "Good company, great afternoons" },
    { image: "images/slide2.webp", heading: "Women who show up for each other" },
    { image: "images/slide3.webp", heading: "Make something that's yours" },
    { image: "images/slide4.webp", heading: "Laughter is part of the plan" },
    { image: "images/slide5.webp", heading: "Cut. Paste. Dream." },
    { image: "images/slide6.webp", heading: "Proud of what we made" }
  ],
  contactNote: "Questions about an event or about joining? Message Jaisu and she'll reply.",

  // Google Sheet > File > Share > Publish to web > CSV
  eventsCsv: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRJ0JDY3tDtsbVejQI17tjiOvlFl_EyL41-ZJjNhqUY-BFcjrp9rqZIGYzh2xm3n9rcGbTgJ5b1uHwy/pub?output=csv",

  // Google Forms: `action` is the form's .../formResponse URL, `fields` maps our fields to its entry.NNN ids.
  registerForm: { action: "https://docs.google.com/forms/d/e/1FAIpQLSd2PQBLORqpE-TgJrJrn6kV2Yaf5Zgv2z30uUzO0IDJWUzHhA/formResponse",
    fields: { event: "entry.438693767", name: "entry.2092647898", email: "entry.997670100", phone: "entry.1932758490",
      word: "entry.1459549801", lifestyle: "entry.537801908", health: "entry.1503069684", career: "entry.1519525286",
      experience: "entry.1487492985", relationship: "entry.189304432", finances: "entry.1726879193", dreams: "entry.1994618941" } },
  // Extra optional questions, shown only on events whose title contains "vision board". Keys match registerForm.fields.
  visionQuestions: [
    ["word", "Describe your 2027 in one word (optional)", { maxlength: 40 }],
    ...[["lifestyle", "Lifestyle goals"], ["health", "Health goals"], ["career", "Career goals"], ["experience", "Experience goals"], ["relationship", "Relationship goals"], ["finances", "Finances goals"], ["dreams", "Your dreams"]]
      .map(([k, t]) => [k, t + " for 2027 (optional)", { rows: 3, maxlength: 1000 }])
  ],
  memberForm: { action: "https://docs.google.com/forms/d/e/1FAIpQLSfWJ9Ootrg3DxA1UAmzwD61qAPnmeibn3cZsTNs1lgaDydjjA/formResponse",
    fields: { message: "entry.438693767", name: "entry.2092647898", email: "entry.997670100", phone: "entry.1932758490" } },

  // Founder page (about.html). Design only: swap in the real words later.
  story: {
    kicker: "Founder",
    title: "Jaisu's Story",
    banner: "images/archive/group-1.webp",
    paragraphs: [
      "A short opening that tells people who Jaisu is and why code:iconic exists. Two or three sentences work best.",
      "How it began. Add the moment the idea for code:iconic came to life, in Jaisu's own words.",
      "Who it is for. Add a few lines about the women who come along and what they find here.",
      "Where it is going. Add what Jaisu hopes the community becomes in Chennai and beyond."
    ],
    photo: ["images/archive/table-2.webp", "Making things together"],
    quote: "A line from Jaisu that sums up what code:iconic is about.",
    pair: [["images/archive/crochet.webp", "Crochet and chats"], ["images/archive/circle-2.webp", "Proud of what we made"]]
  }
};
