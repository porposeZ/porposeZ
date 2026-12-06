"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { ORDER, SCENARIOS, replay } = require("./orderflow");
const event = (id, status, props) => Object.assign({ id, orderId: ORDER, status }, props);
const run = key => replay(SCENARIOS[key].events);
const kinds = result => result.timeline.map(step => step.kind);
test("applies a valid confirmation once", () => {
  const r = run("happy");
  assert.equal(r.status, "confirmed");
  assert.equal(r.updates, 1);
  assert.deepEqual(kinds(r), ["received", "applied"]);
});
test("duplicate keeps the same result and does not attempt another write", () => {
  const r = run("duplicate");
  assert.deepEqual([r.updates, r.duplicates, r.attempts], [1, 1, 1]);
  assert.deepEqual(kinds(r), ["received", "applied", "received", "duplicate"]);
});
test("temporary write failure is retried using the same event ID", () => {
  const r = run("retry");
  assert.deepEqual([r.updates, r.attempts, r.retries], [1, 2, 1]);
  assert.equal(r.timeline.find(step => step.kind === "failed").status, "created");
  assert.deepEqual(kinds(r), ["received", "failed", "retry", "applied"]);
  assert.equal(new Set(r.timeline.map(step => step.id)).size, 1);
});
test("out-of-order event is rejected without a write", () => {
  const r = run("invalid");
  assert.deepEqual([r.status, r.updates, r.rejected, r.attempts], ["created", 0, 1, 0]);
});
test("same ID with different status is a conflict, not a duplicate", () => {
  const r = replay([event("x", "confirmed"), event("x", "fulfilled")]);
  assert.deepEqual([r.status, r.duplicates, r.rejected], ["confirmed", 0, 1]);
});
test("two valid events progress to fulfilled; replay is deterministic", () => {
  const data = [event("x", "confirmed"), event("y", "fulfilled")];
  const r = replay(data);
  assert.deepEqual([r.status, r.updates], ["fulfilled", 2]);
  assert.deepEqual(r, replay(data));
});
test("after three failed writes, retry stops and no status change is recorded", () => {
  const r = replay([event("x", "confirmed", { failWrites: 3 })]);
  assert.deepEqual([r.status, r.updates, r.rejected, r.attempts, r.retries], ["created", 0, 1, 3, 2]);
});
test("unknown order, malformed inputs and unknown status never reach the writer", () => {
  const r = replay([null, event("x", "confirmed", { orderId: "ORD-0" }), event("y", "toString")]);
  assert.deepEqual([r.rejected, r.attempts], [3, 0]);
});
