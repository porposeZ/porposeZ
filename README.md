# Denis Klimovskiy

**AI applications · Automation · API integrations**

I build software for problems I've worked on firsthand. In technical support, I often had to trace a failed request across a cash register, an inventory system, and a customer's ticket history. That experience led me to build **AI Support**, a tool that helps operators find a proven fix and check where it came from.

[Portfolio](https://klimdev.ru) · [Public code](https://github.com/porposeZ/NextJS-site) · [Telegram](https://t.me/porposeZ)

## AI Support

A Python collector reads support conversations from Omnidesk through its REST API and stores them in SQLite. Resolved cases become knowledge cards, each with a symptom, the conditions for applying the fix, and a reference to the original conversation.

For a new ticket, the retrieval step looks up approved cards by application, wording, error code, and software version. The OpenAI API receives the matching cards alongside the anonymized ticket. The operator gets a suggested next step and can check the source before replying.

**One detail that matters:** two customers can report the same HTTP 405 error but need different replies. If one has already supplied a support ID, the assistant checks what information is still missing before suggesting a follow-up.

**Pilot scope:** the collector processed **4,031 conversations**. The December 3 checkpoint contained **485 draft cards** and **10 approved cards**.

## Selected work

| Project | What you can explore |
| --- | --- |
| [Ya Est](https://github.com/porposeZ/NextJS-site) | A service-order prototype with email sign-in, order tracking, and T-Bank payment callbacks. Start with the [application routes](https://github.com/porposeZ/NextJS-site/tree/main/src/app) or the [Prisma schema](https://github.com/porposeZ/NextJS-site/blob/main/prisma/schema.prisma). |
| [UnionConnect](https://github.com/porposeZ/union-connect-web) | An early support workspace for finding knowledge articles and following customer conversations. Request details use Prisma and SQLite. |
| [EPOCH](https://epochrussia.store/) | A clothing store built for a client. Customers browse variants and place orders, while the owner manages the catalog and stock. |
| Content Factory | A personal automation prototype that finds topics, filters duplicates, and sends a shortlist to Telegram for editorial review. Built with the OpenAI Responses API, n8n, and PostgreSQL. |

## Working together

I'm open to remote and hybrid roles, paid internships, and project work in applied AI, automation, and integrations. The quickest way to reach me is [@porposeZ on Telegram](https://t.me/porposeZ).
