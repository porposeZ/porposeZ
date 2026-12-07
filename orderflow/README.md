# OrderFlow · Integration replay

A compact offline demo for an API integration. It shows what happens after an order event arrives twice, a write fails temporarily, or a status arrives before its prerequisite.

## Run the demo

**[Open the interactive demo](https://klimdev-demos.c4200098.chatgpt.site/orderflow)** · **[Download the standalone offline HTML](https://raw.githubusercontent.com/porposeZ/porposeZ/main/orderflow/preview.html)**. Open the downloaded `preview.html` in a browser without any other files.

Open **index.html** in a browser with the three companion files alongside it. No build, installer, server, login, API key, or network access is required.

| Scenario | What to verify |
| --- | --- |
| Normal delivery | Order moves from created to confirmed; one write applies. |
| Duplicate event | Both deliveries appear in the timeline, but only one write applies. |
| Temporary failure | The simulated first write fails; the same event ID succeeds on the second attempt. |
| Out-of-order status | A fulfillment event cannot skip confirmation; current order status remains created. |

Select **Inspect the synthetic input** to see exactly what was replayed. Each click replays an independent scenario from the same starting state.

## Technical design

The pure replay engine in **orderflow.js** checks the event and its order, records IDs only after successful writes, and rejects an ID reused for a conflicting status. A simple transition table admits **created → confirmed → fulfilled**. The writer is simulated and retries at most twice after the first attempt. The timeline exposes outcomes instead of silently swallowing a duplicate or failure.

Run the eight tests with Node.js 18 or newer:

    node --test orderflow.test.js

The fixtures contain one fictional order and no personal or business data. This project has no live webhook endpoint, durable storage, concurrency, authentication, payment logic, backoff timer or production retry worker. In a real service, duplicate detection and state update would share one atomic durable transaction; delayed retry would have explicit backoff and an alert/dead-letter path. The demo does not claim delivery guarantees across processes or reloads.
