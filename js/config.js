// Everything you may want to edit lives here. Events live in the Google Sheet.
export default {
  name: "code:iconic",
  // Flip to true once GoDaddy DNS points at GitHub Pages: it writes the CNAME file and switches canonical/share/sitemap URLs to the custom domain.
  useCustomDomain: false,
  // customDomainUrl: "https://codeiconic.co.in",   // re-enable with useCustomDomain once GoDaddy DNS is ready
  siteUrl: "https://codeiconic.github.io",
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
    fields: { event: "", name: "entry.2092647898", phone: "entry.1932758490", who: "entry.1459549801", goals: "entry.537801908" } },
  // The two questions on the registration form besides name and phone. Keys match registerForm.fields.
  registerQuestions: [
    ["who", "Describe who you want to be in 2027 (be as specific as you can be)", { rows: 3, maxlength: 1000, required: true }],
    ["goals", "List down your goals (Health, Wealth, Experience, Career, Lifestyle and Mindset)", { rows: 5, maxlength: 1000, required: true }]
  ],
  memberForm: { action: "https://docs.google.com/forms/d/e/1FAIpQLSfWJ9Ootrg3DxA1UAmzwD61qAPnmeibn3cZsTNs1lgaDydjjA/formResponse",
    fields: { message: "entry.438693767", name: "entry.2092647898", email: "entry.997670100", phone: "entry.1932758490" } },

  story: {
    kicker: "Founder",
    title: "Jaisu's Story",
    banner: "images/archive/group-1.webp",
    paragraphs: [
      "I'm Jaisu, founder of code:iconic. I'm an engineer, a student, a designer, a sister, a daughter, a girlfriend and many things every typical Indian woman is, but is rarely appreciated for.",
      "When I moved to Chennai from home, I couldn't find one group of friends who supported my dreams and helped me grow while also having fun. Not in office, not in college. Other communities focused on fun, and that wasn't enough.",
      "So I built code:iconic for women who are iconic: hustling, smart, sexy, ambitious and spontaneous, who want to build their own empire and make the most of life.",
      "Our mission: to bring women together to find like-minded people and grow while having fun.",
      "Our vision: every woman here reaching her highest, hottest self while living her life.",
      "Our theme: don't just have fun. Learn, grow and level up.",
      "Who it's for: women in their 20s in Chennai, whether you're in IT, in college, new to the city or still looking for your people. A space to express yourself and feel heard and loved.",
      "What we hope you do here: find your friend group, share your milestones, try new things and pull each other up."
    ],
    photo: ["images/archive/table-2.webp", "Making things together"],
    quote: "Helping women reach their highest, hottest self while living their life.",
    pair: [["images/archive/crochet.webp", "Crochet and chats"], ["images/archive/circle-2.webp", "Proud of what we made"]]
  }
};
