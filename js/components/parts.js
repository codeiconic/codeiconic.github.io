/* Home page pieces: the next-gathering countdown, the founder strip and the Instagram strip. */
import C from "../config.js?v=20261215191945";
import { h, arch, logoMark, safeUrl } from "../lib/dom.js?v=20261215191945";
import { icon } from "../lib/icons.js?v=20261215191945";
import { startOf, pretty } from "../lib/events.js?v=20261215191945";

/* Counts down to the next event; call .update(event | null) whenever the sheet changes. */
export function nextUp() {
  const box = h("div", { class: "next" });
  let timer = null;
  const countdown = e => {
    const cells = ["Days", "Hrs", "Min", "Sec"].map(l => [h("b", null, "00"), h("span", null, l)]);
    const tick = () => {
      const s = Math.max(0, Math.floor((startOf(e) - Date.now()) / 1000));
      [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60].forEach((v, i) => cells[i][0].textContent = String(v).padStart(2, "0"));
    };
    tick(); clearInterval(timer); timer = setInterval(tick, 1000);
    return h("div", { class: "cd", role: "timer", "aria-label": "Time until " + e.title }, cells.map(c => h("div", null, c)));
  };
  const update = e => {
    if (!e) { clearInterval(timer); box.replaceChildren(); box.hidden = true; return; }
    box.hidden = false;
    box.replaceChildren(
      h("div", null, h("p", { class: "eyebrow" }, "Next gathering"), h("h3", null, e.title),
        h("p", { class: "muted" }, pretty(e.date) + (e.time ? " · " + e.time.split("-")[0].trim() : ""))),
      countdown(e));
  };
  update(null);
  return { box, update };
}

export const founder = () => h("section", { class: "founder" },
  h("img", { src: C.story.photo[0], alt: C.story.photo[1], loading: "lazy", width: 800, height: 1000 }),
  h("div", null, h("p", { class: "eyebrow" }, "Who runs this"), h("h2", null, "Meet ", h("em", null, "Jaisu")),
    h("p", { class: "lead" }, C.founderLine), h("a", { class: "btn ghost", href: "about.html" }, "Read her story")));

export const instaCard = () => h("a", { class: "insta", href: safeUrl(C.instagram), rel: "noopener", "aria-label": "Follow us on Instagram " + C.instagramHandle },
  h("div", { class: "who" }, h("div", { class: "avatar" }, logoMark()), h("h3", null, C.instagramHandle)),
  h("div", { class: "thumbs", "aria-hidden": "true" }, ["table-1.webp", "mugs.webp", "hug.webp", "circle-2.webp"].map(f => h("img", { src: arch(f), alt: "", loading: "lazy", width: 80, height: 80 }))),
  h("span", { class: "btn" }, icon("instagram", 16), "Follow us"));
