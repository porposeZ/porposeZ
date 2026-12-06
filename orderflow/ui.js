"use strict";
(() => {
  const { SCENARIOS, replay } = globalThis.OrderFlow;
  const get = id => document.getElementById(id);
  const metrics = [["updates", "Applied updates"], ["duplicates", "Duplicates skipped"], ["retries", "Retry attempts"], ["rejected", "Rejected events"]];
  const buttons = [];
  function make(tag, label, cls) {
    const node = document.createElement(tag);
    if (label !== undefined) node.textContent = label;
    if (cls) node.className = cls;
    return node;
  }
  function show(key) {
    const example = SCENARIOS[key], result = replay(example.events);
    for (const [id, button] of buttons) button.setAttribute("aria-pressed", String(id === key));
    get("description").textContent = example.description;
    get("order").textContent = result.orderId;
    get("status").textContent = result.status;
    get("announcement").textContent = example.label + ". Order " + result.status + ". " + result.updates + " applied, " + result.duplicates + " duplicates, " + result.retries + " retries, " + result.rejected + " rejected.";
    get("metrics").replaceChildren(...metrics.map(([property, label]) => {
      const metric = make("div");
      metric.append(make("dt", label), make("dd", result[property]));
      return metric;
    }));
    get("timeline").replaceChildren(...result.timeline.map(entry => {
      const item = make("li"), caption = make("span", entry.kind, "tag tag-" + entry.kind);
      const annotation = entry.id + (entry.attempt === null ? "" : " · attempt " + entry.attempt) + " · status: " + entry.status;
      const body = make("div");
      body.append(make("strong", entry.summary), make("small", annotation));
      item.append(caption, body);
      return item;
    }));
    get("payload").textContent = JSON.stringify(example.events, null, 2);
  }
  for (const [index, [key, scenario]] of Object.entries(SCENARIOS).entries()) {
    const button = make("button");
    button.type = "button";
    button.dataset.scenario = key;
    button.append(make("small", "0" + (index + 1)), make("span", scenario.label));
    button.onclick = () => show(key);
    buttons.push([key, button]);
    get("scenarios").append(button);
  }
  show("happy");
})();
