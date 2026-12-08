# Denis Klimovskiy

**Technical support · API integrations · Applied AI**

I troubleshoot API integrations and build tools that make support workflows easier to diagnose. My support experience includes point-of-sale and inventory integrations, reproducing issues, reading HTTP responses and checking how requests change records.

[Portfolio](https://klimdev.ru) · [Telegram](https://t.me/porposeZ)

## Featured project

### My Space Planner
A self-hosted workspace for tasks, calendar events, reminders, and files. Run your own instance without connecting external services; integrations are optional.

[Source and setup](https://github.com/porposeZ/my-space-planner) · [Download source ZIP](https://github.com/porposeZ/my-space-planner/archive/c91de17f1b7aa65e811016414ac8f160e2295e11.zip) · MIT license

## Try two demos

[Open the demo hub](https://klimdev-demos.c4200098.chatgpt.site)

### 1. AI Support · Ticket triage
Two tickets have the same HTTP error. When the second already includes the terminal ID, the assistant asks only for the failure time. If no approved instruction matches, it leaves the case for an operator.

[Open interactive demo](https://klimdev-demos.c4200098.chatgpt.site/ai-support) · [Python, test cases and run instructions](./ai-support-demo)

The browser runs offline on synthetic tickets. Real model selection is an optional CLI step using your own key. No work data or customer records are included in this demo.

### 2. OrderFlow · Integration replay
Send a simulated order event twice, retry a failed write, or replay a status delivered out of order. See exactly which writes were applied and why the rest were rejected.

[Open interactive demo](https://klimdev-demos.c4200098.chatgpt.site/orderflow) · [JavaScript engine, tests and run instructions](./orderflow)

The replay runs in browser memory with fictional events. It does not expose a live webhook or process real orders.

## Other work

- **EPOCH:** storefront and order-management project. Source is private; ask for a walkthrough.
- **Content Factory:** private editorial automation prototype built around n8n and Telegram review. No public workflow export yet.
- **Ya Est:** older Next.js order-lifecycle prototype, not a production marketplace. [Source and limitations](https://github.com/porposeZ/ya-est).

## Reusable workflows

[AI-assisted engineering workflows](./ai-workflows): API triage, regression review and synthetic test data. Each includes a fictional example and a self-check. These are review checklists, not executable plugins.
