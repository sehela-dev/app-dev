import assert from "node:assert/strict";
import { test } from "node:test";

import { formatSiteContentDate, mergeSiteContent } from "./site-content.ts";

const fallback = {
  hero: { title: "Hello", lead: "Lead" },
  rows: [{ name: "one" }],
  paragraphs: ["a"],
};

test("mergeSiteContent keeps defaults for missing or mistyped fields", () => {
  const merged = mergeSiteContent(fallback, {
    hero: { title: "Updated", lead: 42 },
    extra: "ignored",
  });

  assert.deepEqual(merged, {
    hero: { title: "Updated", lead: "Lead" },
    rows: [{ name: "one" }],
    paragraphs: ["a"],
  });
});

test("mergeSiteContent replaces arrays from the CMS", () => {
  const merged = mergeSiteContent(fallback, {
    rows: [{ name: "two" }, { name: "three" }],
    paragraphs: ["b", "c"],
  });

  assert.deepEqual(merged.rows, [{ name: "two" }, { name: "three" }]);
  assert.deepEqual(merged.paragraphs, ["b", "c"]);
});

test("mergeSiteContent falls back when remote is null or not an object", () => {
  assert.deepEqual(mergeSiteContent(fallback, null), fallback);
  assert.deepEqual(mergeSiteContent(fallback, "nope"), fallback);
});

test("formatSiteContentDate formats an ISO date or returns empty", () => {
  assert.equal(formatSiteContentDate(null), "");
  assert.equal(formatSiteContentDate("not-a-date"), "");
  assert.match(formatSiteContentDate("2026-12-10T01:00:00Z"), /2026/);
});
