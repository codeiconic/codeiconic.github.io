import test from "node:test";
import assert from "node:assert";
import { parseEvents, startOf } from "./events.js";
import { memberValues, registerValues } from "./forms.js";

const form = o => new Map(Object.entries(o));

test("sheet rows parse, quoted commas survive, unpublished rows drop", () => {
  const e = parseEvents('title,date,time,published,photos\n"Chai, Crochet",10/01/2027,4:00 PM,TRUE,"a.webp, b.webp"\nHidden,2027-01-11,,FALSE,');
  assert.equal(e.length, 1);
  assert.deepEqual([e[0].date, e[0].photoList.length, startOf(e[0]).toISOString()], ["2027-01-10", 2, "2027-01-10T10:30:00.000Z"]);
});

test("bad input is rejected", () => {
  assert.equal(memberValues(form({ name: "A", email: "x", phone: "1", message: "" })), null);
  assert.equal(registerValues(form({ name: "Asha", phone: "9876543210" }), { title: "Vision Board", date: "2027-01-10" }), null);
  assert.equal(registerValues(form({ name: "Asha", phone: "9876543210" }), { title: "Brunch", date: "2027-01-10" }).who, "[Brunch, 2027-01-10] Not asked");
});
