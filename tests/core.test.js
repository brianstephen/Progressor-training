import test from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_TAG,
  dedupeRecords,
  gap,
  maxKg,
  mean,
  mergeRecords,
  csvRow,
  normalizeRecord,
} from "../core.js";

test("normalizeRecord supplies the default tag", () => {
  assert.equal(normalizeRecord({ d: "2026-01-01", t: "" }).g, DEFAULT_TAG);
});

test("dedupeRecords removes duplicate sessions", () => {
  const record = { d: "2026-01-01 10:00", h: "L", m: "peak", g: "Low" };
  const result = dedupeRecords([record, { ...record }]);
  assert.equal(result.records.length, 1);
  assert.equal(result.removed, 1);
});

test("mergeRecords imports only unseen records", () => {
  const existing = { d: "2026-01-01 10:00", h: "L", m: "peak", g: "Low", v: 50 };
  const history = [{ ...existing }];
  const incoming = [{ ...existing }, { d: "2026-01-02 10:00", h: "R", m: "peak", g: "Low", v: 45 }];
  assert.equal(mergeRecords(history, incoming), 1);
  assert.equal(history.length, 2);
});

test("gap reports right-left imbalance", () => {
  assert.equal(gap(100, 110), 100 * 10 / 110);
  assert.equal(gap(0, 110), null);
});

test("force helpers calculate means and maxima", () => {
  assert.equal(mean([{ kg: 10 }, { kg: 20 }]), 15);
  assert.equal(maxKg([{ kg: 10 }, { kg: 25 }, { kg: 20 }]), 25);
});

test("csvRow supports quotes and escaped quotes", () => {
  assert.deepEqual(csvRow('date,"tag, hold","say ""hi"""'), ["date", "tag, hold", 'say "hi"']);
});
