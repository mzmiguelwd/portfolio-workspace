---
name: Naticake
order: 1
visual: naticake
summary: 'An order management app for a real cookie business in Cali: counter sales, a live kitchen screen and sales metrics.'
role: 'Product owner and main developer in a team of six. I gathered the requirements with the owner and wrote most of the code.'
details:
  status: 'Version 1.0.0 is live. The owner is trying it step by step, starting with orders and sales metrics.'
  technologies: [React, TypeScript, Express, Prisma, PostgreSQL]
  code: https://github.com/mzmiguelwd/naticake-workspace
---

## The problem

The owner took her orders on WhatsApp. At the end of each day, she counted the sales by hand and copied them into Excel to know how much she had sold, and of what.

It took time every day, and comparing one day with another was difficult.

## Three technical decisions

### The kitchen sees new orders live

The kitchen needed to see each new order without refreshing the page. I considered asking the server every few seconds, which wastes requests, and WebSockets, which let both sides send messages.

**I chose Server-Sent Events.** The information only travels from the server to the screen, so a two-way channel was not necessary. When the kitchen starts an order, that is a normal request.

**What it cost.** If the connection drops, the screen misses the new events. When it reconnects, it loads the full list again, because the database is the only source of truth. The connections also live in the memory of one server, so with more servers I would need a shared channel.

### Test data lives inside production

I needed to show and test the real app without changing the client's sales. The usual answer is a second environment with its own database, but the budget did not allow it.

**I chose to mark the test data.** Everything a developer account creates is saved as a test. The server decides it from the account's role, never from the browser, and each query filters by that mark. The database also rejects an order that does not match its customer.

**What it cost.** Every new query must remember the filter, or test orders would mix with the real sales. Both kinds also share the same counter, so my tests leave gaps in the client's order numbers. With more budget, I would use a separate environment.

### A guided WhatsApp bot instead of AI

Customers already ordered on WhatsApp, so I wanted a bot that could take those orders. I tried letting an AI hold the whole conversation. The free models were often unavailable or took too long to answer simple questions, and the client did not need to pay for a better one.

**I chose a guided flow** with buttons and lists. It is predictable, and a person can take over the chat at any time.

**What it cost.** The bot is built and tested, but it is not in use. Turning it on needed another phone line, or changes to the number her customers already know, and the benefit did not justify it yet.

**What I learned.** This was also our final university project, and we wanted to show these integrations. In a normal project, I would compare the real benefit with the cost before building.
