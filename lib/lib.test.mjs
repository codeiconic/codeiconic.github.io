import test from "node:test";
import assert from "node:assert";
import { parseEvents, startOf } from "./events.js";
import { blocks } from "./collage.js";
import { memberValues, registerValues } from "./forms.js";

const form = o => new Map(Object.entries(o));

test("sheet rows parse, quoted commas survive, unpublished rows drop", () => {
  const e = parseEvents('title,date,time,published,photos\n"Chai, Crochet",10/01/2027,4:00 PM,TRUE,"a.webp, b.webp"\nHidden,2027-01-11,,FALSE,');
  assert.equal(e.length, 1);
  assert.deepEqual([e[0].date, e[0].photoList.length, startOf(e[0]).toISOString()], ["2027-01-10", 2, "2027-01-10T10:30:00.000Z"]);
});

test("bad input is rejected", () => {
  assert.equal(memberValues(form({ name: "A", email: "x", phone: "1", message: "" })), null);
  assert.equal(registerValues(form({ name: "Asha", phone: "9876543210", city: "Erode" }), { title: "Vision Board", date: "2027-01-10" }), null);
  assert.equal(registerValues(form({ name: "Asha", phone: "9876543210", city: "Erode" }), { title: "Brunch", date: "2027-01-10" }).event, "Brunch, 2027-01-10");
});

test("only proper details pass", () => {
  const ok = { name: "Asha K", email: "asha@example.com", phone: "+91 98765-43210", city: "Salem", message: "I love crochet and books" };
  assert.equal(memberValues(form(ok)).phone, "9876543210");
  for (const bad of [{ city: "Delhi" }, { name: "Asha123" }, { phone: "1234567890" }, { phone: "9999999999" }, { email: "a@b.c" }, { message: "aaaaaaaaaaaa" }])
    assert.equal(memberValues(form({ ...ok, ...bad })), null, JSON.stringify(bad));
});

test("collage blocks keep every photo, 3 to 5 each", () => {
  for (let n = 3; n < 30; n++) {
    const b = blocks([...Array(n).keys()]);
    assert.equal(b.flat().length, n);
    assert.ok(b.every(x => x.length >= 3 && x.length <= 5), `${n}`);
  }
});
