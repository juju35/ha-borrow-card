import assert from "node:assert/strict";
import { test } from "node:test";
import { mod } from "./source.mjs";

const { daysUntil, normalizeLoans, loanSummary, normalizeConfig } = mod;

test("daysUntil and loan status classification", () => {
  const now = Date.parse("2026-12-31T12:00:00Z");
  assert.equal(daysUntil("2027-01-02T12:00:00Z", now), 2);
  const loans = normalizeLoans(
    {
      items: [
        { id: "1", name: "Drill", person: "Marc", direction: "lent", due: "2026-12-29T12:00:00Z" },
        { id: "2", name: "Book", person: "Léa", direction: "borrowed", due: "2027-01-15T12:00:00Z" },
      ],
    },
    new Set(),
    now,
  );
  assert.equal(loans[0].overdue, true);
  assert.equal(loans[0].tone, "alert");
  assert.equal(loanSummary(loans).statusKey, "status_overdue");
});

test("normalizeConfig defaults and returned set", () => {
  const cfg = normalizeConfig({ layout: "bad" });
  assert.equal(cfg.layout, "list");
  const loans = normalizeLoans({ items: [{ id: "a", name: "Key" }] }, new Set(["a"]));
  assert.equal(loans[0].returned, true);
  assert.equal(loanSummary(loans).statusKey, "status_clear");
});

test("a loan due today is not overdue, the day after it is", () => {
  const at = (d) => normalizeLoans({ items: [{ name: "Drill", due: "2027-01-10" }, null] }, new Set(), new Date(d).getTime())[0];
  assert.equal(at("2027-01-10T23:00:00").overdue, false);
  assert.equal(at("2027-01-11T00:30:00").overdue, true);
});

test("matching labels keep separate to-do entries", () => {
  const rows = ["a", "b"].map((key) => ({ id: key, name: "Same" }));
  const done = new Set(["a"]);
  const result = normalizeLoans({ items: rows }, done);
  assert.deepEqual(result.map((row) => row.todoKey), ["a", "b"]);
  assert.deepEqual(result.map((row) => row.returned), [true, false]);
});

test("an unavailable to-do list cannot receive a completion", () => {
  const card = Object.create(mod.BorrowCard.prototype);
  card._config = { todo_entity: "todo.home" };
  const list = { state: "unavailable" };
  card._hass = { states: { "todo.home": list } };
  assert.equal(card._canTick, false);
  list.state = "0";
  assert.equal(card._canTick, true);
});

test("what was ticked off by a name now shared stays so for the first one", () => {
  const rows = ["a", "b"].map((key) => ({ id: key, name: "Same" }));
  assert.deepEqual(normalizeLoans({ items: rows }, new Set(["Same"])).map((row) => row.returned), [true, false]);
});
