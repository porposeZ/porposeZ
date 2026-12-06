(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.OrderFlow = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  const ORDER = "ORD-1042";
  const transitions = { created: "confirmed", confirmed: "fulfilled", fulfilled: null };
  const maxAttempts = 3;
  const event = (id, status, extra) => Object.assign({ id, orderId: ORDER, status }, extra);
  const happy = event("evt-101", "confirmed");
  const SCENARIOS = Object.freeze({
    happy: Object.freeze({ label: "Normal delivery", description: "A confirmation moves one order to the next valid state.", events: Object.freeze([Object.freeze(happy)]) }),
    duplicate: Object.freeze({ label: "Duplicate event", description: "The same event arrives twice. Only one order update is applied.", events: Object.freeze([happy, happy]) }),
    retry: Object.freeze({ label: "Temporary failure", description: "The first write fails; retry applies the update with the same event ID.", events: Object.freeze([Object.freeze(event("evt-102", "confirmed", { failWrites: 1 }))]) }),
    invalid: Object.freeze({ label: "Out-of-order status", description: "A fulfillment arrives before confirmation. The order stays created.", events: Object.freeze([Object.freeze(event("evt-103", "fulfilled"))]) })
  });
  const own = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);

  function replay(events) {
    let status = "created";
    const seen = new Map(), timeline = [];
    let updates = 0, duplicates = 0, retries = 0, rejected = 0, attempts = 0;
    const add = (kind, id, summary, attempt = null) =>
      timeline.push({ step: timeline.length + 1, kind, id, summary, attempt, status });

    for (const data of events) {
      const id = typeof data?.id === "string" && /^[a-z0-9-]{1,48}$/.test(data.id) ? data.id : "(invalid ID)";
      add("received", id, "Event received");
      if (id === "(invalid ID)" || data.orderId !== ORDER || !own(transitions, data.status)) {
        rejected++; add("rejected", id, "Rejected: invalid event, order, or status"); continue;
      }
      if (seen.has(id)) {
        if (seen.get(id) === data.status) {
          duplicates++; add("duplicate", id, "Ignored: event ID already applied");
        } else {
          rejected++; add("rejected", id, "Rejected: event ID reused for a different status");
        }
        continue;
      }
      if (transitions[status] !== data.status) {
        rejected++;
        add("rejected", id, "Rejected: " + status + " → " + data.status + " is not allowed");
        continue;
      }
      const failWrites = Number.isSafeInteger(data.failWrites) && data.failWrites >= 0 ? data.failWrites : 0;
      for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        attempts++;
        if (attempt <= failWrites) {
          add("failed", id, "Simulated write failed", attempt);
          if (attempt === maxAttempts) {
            rejected++; add("rejected", id, "Stopped: retry limit reached", attempt);
          } else {
            retries++; add("retry", id, "Retrying with the same event ID", attempt + 1);
          }
          continue;
        }
        status = data.status;
        seen.set(id, status);
        updates++;
        add("applied", id, "Status updated to " + status, attempt);
        break;
      }
    }
    return { orderId: ORDER, status, updates, duplicates, retries, rejected, attempts, timeline };
  }
  return { ORDER, SCENARIOS, replay };
});
