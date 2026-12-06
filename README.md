# Denis Klimovskiy

**Applied AI · Backend development · API integrations**

I build tools for support teams and web applications that handle orders, inventory, and payments. My day-to-day work spans Python, TypeScript, SQL, and the details of getting independent systems to agree on what happened to a request.

[Portfolio](https://klimdev.ru) · [Telegram](https://t.me/porposeZ)

## AI Support

[Try the synthetic ticket demo](https://raw.githack.com/porposeZ/ai-support-workspace/d3fa0c45b10681466c46370d6a4f8af33de38087/demo/index.html) · [Python implementation and regression tests](https://github.com/porposeZ/ai-support-workspace/tree/main/demo)

A retrieval-augmented assistant for support engineers. A Python collector reads ticket threads through the Omnidesk REST API and stores them in SQLite. Resolved cases supply the material for knowledge cards. Each card records when a fix applies, what the operator can do, and which conversation supports it.

**Retrieval.** The application routes the ticket to a product, then searches a read-only SQLite index of approved cards. Matching uses terms from the message, error codes, and software versions. Product-specific rules narrow the candidates further: if the customer has already supplied a support ID, a card asking for that ID is ineligible.

**Model contract.** Each request to the OpenAI Responses API contains the anonymized ticket, the candidate cards, and a JSON Schema built for that request. The schema restricts `card_id` to the retrieved IDs or `null`. The model can select a candidate or leave the field empty. The application resolves the selected ID to its source and assembles the operator note. Regression tests cover similar-looking tickets that require different follow-up questions.

## Selected projects

### Ya Est · Service marketplace

Built the order flow in Next.js and TypeScript, with PostgreSQL and Prisma for persistence. An order moves from review through pricing and payment to fulfillment. The schema keeps its current status on the order and records its history in a separate `OrderEvent` model. The T-Bank integration handles payment initialization and callbacks. Email sign-in and customer sessions use NextAuth.

[Repository](https://github.com/porposeZ/ya-est) · [Application routes](https://github.com/porposeZ/ya-est/tree/main/src/app) · [Database schema](https://github.com/porposeZ/ya-est/blob/main/prisma/schema.prisma)

### EPOCH · Clothing store

Built a storefront and an admin application for a clothing brand. Customers order a specific product variant. The owner manages variants, stock, and orders from the admin panel. The application uses Next.js, TypeScript, Prisma, and PostgreSQL and runs on a VPS.

[Storefront](https://epochrussia.store/)

### Content Factory · Editorial automation prototype

Built a topic-discovery workflow with n8n and the OpenAI Responses API. It collects sources, filters duplicate topics, and sends a shortlist to Telegram for review. PostgreSQL stores workflow state and script revisions, so the editor can review a revision before recording the voice-over. The workflow also tracks API usage and cost.

## Integrations

I've configured data exchange between Evotor point-of-sale applications, MoySklad, and StoreHouse. When a receipt or order gets stuck, I reproduce the workflow, compare the JSON request and HTTP response with the API contract, and use SQL to check which state was actually persisted.

Open to applied AI, backend, and automation work. [Contact me on Telegram](https://t.me/porposeZ).
