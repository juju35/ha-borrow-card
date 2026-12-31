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
