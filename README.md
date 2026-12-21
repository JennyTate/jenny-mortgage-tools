<img src="assets/icon-512.png" width="88" alt="Mortgage Tools by Jenny icon: a cream house outline on a green square">

# Mortgage Tools by Jenny

[![Mortgage Tools by Jenny - Listed on Claude AI Directory](https://www.claudeai.directory/badge/mortgage-tools-by-jenny)](https://www.claudeai.directory/launches/mortgage-tools-by-jenny)

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-jennytate-jenny-mortgage-tools-f567654d/badge.svg)](https://www.tensorblock.co/mcp/servers/github-jennytate-jenny-mortgage-tools-f567654d)

Six Canadian mortgage calculators that an AI assistant (Claude, ChatGPT and others) can call for you. It is for homeowners and borrowers in Canada who want to compare renewal offers, extra payments, breaking a mortgage early or debt consolidation, using their own figures. Free to use, no account, no sign-in, no email.

```
https://mcp.jenny.mortgage/mcp
```

**To add it:** in your assistant's connector settings, add a custom (remote MCP) connector, paste the address above and leave authentication at none. Then start your message with "Use Mortgage Tools by Jenny."

The only official endpoint is https://mcp.jenny.mortgage/mcp

Published by Jenny Tate, an Ontario mortgage agent. Results are educational scenarios, not advice, an approval or a lender quote. This repository holds documentation and an open-source [connector kit](#connector-kit); the server's source code is not published.

<img src="assets/result-card-renewal-comparison.png" width="640" alt="Result card comparing two renewal offers over 60 months: scheduled payment, interest, cash costs, cash credits and modeled borrowing cost for each offer, with a warning about unconfirmed cashback repayment terms">

*The result card for a renewal comparison, as displayed inside an assistant. The figures are made up for the example. The card can look different in another assistant or a later version.*

## Contents

- [What it does](#what-it-does)
- [The six tools](#the-six-tools)
- [Quick start](#quick-start)
- [How to ask](#how-to-ask)
- [A worked example](#a-worked-example)
- [What it does not do](#what-it-does-not-do)
- [Accuracy and scope](#accuracy-and-scope)
- [Privacy](#privacy)
- [Technical details](#technical-details)
- [Connector kit](#connector-kit)
- [Publisher](#publisher)
- [Support and security](#support-and-security)
- [Licence and use](#licence-and-use)
- [Links](#links)

## What it does

You ask a mortgage question in plain words. The assistant passes your figures to the calculators, and they return payments, interest, costs and the debt left for each scenario, in Canadian dollars.

- **Renewal offers.** Compare two or three offers for the same balance, including switching lender, cashback and switching costs.
- **Extra payments.** See what a higher payment, recurring extra payments or lump sums would do to one mortgage.
- **Break or stay.** Compare leaving a mortgage before the term ends with keeping it, using the penalty your lender quoted.
- **Debt consolidation.** Compare rolling debts you already have (credit card, car loan, line of credit) into a mortgage with keeping them separate.
- **Missing figures.** Find out which figures are still needed before a comparison can run.
- **Guides.** Read one of nine short preparation guides, written for Ontario.

It works only from the rates and terms you supply. A cost you do not know yet is never treated as zero.

## The six tools

| Tool | What it does | What you need to supply |
|---|---|---|
| `diagnose_mortgage_comparison` | Lists what is still missing, in priority order, with up to three questions for the assistant to ask you. | Which comparison you want: renewal, extra payments, break or stay, or debt consolidation. Add any figures you already have. |
| `compare_renewal_offers` | Compares two or three offers for the same balance over a common horizon: payments, interest, debt left and a modelled borrowing cost for each offer. | Your mortgage balance, and for each offer its rate, how the rate compounds (semi-annually or monthly), term, amortization, payment frequency, cashback and switching costs. |
| `plan_mortgage_prepayments` | Compares one mortgage with and without the extras you describe: a higher regular payment, recurring extra payments, or up to 50 lump sums. Shows interest, debt left and the modelled payoff period for both paths. | Your mortgage balance, rate, how the rate compounds, term, amortization and payment frequency, and the extra payments you have in mind. For a limits check, also your prepayment privilege limits and the date your payment schedule starts. |
| `compare_break_or_stay` | Compares keeping your mortgage with a replacement offer you supply, counting the penalty your lender quoted. Shows cashflow payback and, separately, the point where total borrowing cost crosses over. | Your lender's dated payout quote with the penalty on it, your mortgage balance, current rate, how it compounds, amortization, payment frequency and the months left in your term. For the replacement offer: its rate, how it compounds, term, amortization and payment frequency. |
| `compare_debt_consolidation` | Compares three scenarios over the same horizon: keep the mortgage and the debts, consolidate and pay the new minimum payment, or consolidate and keep the same monthly repayment budget. Shows interest, fees and debt left for each. | Your mortgage balance, current rate, how it compounds, term, amortization and payment frequency, the same details for the replacement offer, the penalty your lender quoted, and for each of 1 to 10 debts its balance, its rate and its fixed monthly payment (or that it is interest-only). |
| `get_mortgage_guide` | Returns one short, dated preparation guide written for Ontario, with its public source. | A topic: renewal, switching costs, offers with unequal terms, payment versus cost, a renewal checklist, prepayments, break or stay, debt consolidation, or the calculation method. |

The assistant fills in the tool inputs from what you tell it, so you do not need to learn the field names. Developers: the server's `tools/list` response is the source of truth for the exact inputs.

## Quick start

You add the server once, as a custom connector. There is no sign-in step, so leave any authentication setting at none. Each assistant decides who may add a custom connector, so the option can depend on your plan, your workspace administrator or your region. Menu names change; where these steps differ from what you see, follow the assistant's own help page.

### Claude (web or desktop)

[Add to Claude](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Mortgage%20Tools%20by%20Jenny&connectorUrl=https%3A%2F%2Fmcp.jenny.mortgage%2Fmcp) opens Claude with the name and address filled in. You review and confirm. If that does not open, add it by hand:

1. In Claude on the web, open **Customize**, then **Connectors**.
2. Choose **Add**, then **Add custom connector**.
3. Give it a name, paste the server address under **MCP server URL**, including its `/mcp` ending, then choose **Continue**.
4. Leave authentication on **No sign-in**, which Claude picks by itself, then choose **Add**.
5. On the connector's page, choose **Connect**. In a chat, click the tool's line to open the result card.

Anthropic says the plan with no monthly fee allows one custom connector and Pro and Max allow more; on Team and Enterprise an owner adds it. A connector cannot be added in the mobile app, but it shows there once added on the web or desktop.

### ChatGPT (web)

1. In ChatGPT on the web, open **Plugins** in the left menu.
2. Choose **Add**, then **Add custom MCP server**, and give it a name.
3. Under **Server URL**, paste the server address, including its `/mcp` ending.
4. Set **Authentication** to **No authentication**.
5. Tick the box to confirm, choose **Create as a plugin**, then **Connect**.

OpenAI says account and workspace policies apply to adding and using custom MCP servers, so the option may be missing on some accounts.

### Vibe (Mistral, formerly Le Chat)

1. In Vibe on the web, open **Connectors** in the left menu.
2. Choose **Add connector**, then **Add a custom connector**.
3. Under **Connector name**, type a name with no spaces, such as `MortgageToolsByJenny`. Under **Server**, paste the server address, including its `/mcp` ending.
4. Leave **Authentication** on **No Authentication**, which Vibe picks by itself, then choose **Add connector**.
5. On the connector's page, choose **Try now** to open a chat with the connector attached.

Adding a connector is an administrator action on every plan. On a personal plan the account owner is the administrator.

### VS Code

Create `.vscode/mcp.json` in your project with:

```json
{
  "servers": {
    "Mortgage Tools by Jenny": {
      "type": "http",
      "url": "https://mcp.jenny.mortgage/mcp"
    }
  }
}
```

VS Code shows the server as running with six tools above the entry in that file. Ask your question in the chat in agent mode.

### Cursor

Create `.cursor/mcp.json` in your project with:

```json
{
  "mcpServers": {
    "Mortgage Tools by Jenny": {
      "url": "https://mcp.jenny.mortgage/mcp"
    }
  }
}
```

The [`cursor-plugin/`](cursor-plugin/) folder in this repository holds the same address as a Cursor plugin (`.cursor-plugin/plugin.json` and `mcp.json`).

### Claude Desktop or any client that runs a local command (npx bridge)

For a client that starts MCP servers as local commands instead of adding a remote address, use the stdio bridge in [`packages/bridge/`](packages/bridge/). It needs Node.js 18 or later and forwards to the official address only. The package is not on npm yet; this snippet works once it is published. In Claude Desktop, add this to `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "mortgage-tools-by-jenny": {
      "command": "npx",
      "args": ["-y", "mortgage-tools-by-jenny"]
    }
  }
}
```

### Claude Code

Save this as a file, for example `jenny.mcp.json`:

```json
{
  "mcpServers": {
    "mortgage-tools-by-jenny": {
      "type": "http",
      "url": "https://mcp.jenny.mortgage/mcp"
    }
  }
}
```

Then start Claude Code with it:

```
claude --mcp-config jenny.mcp.json
```

This is the method that was tested. Claude Code also has a `claude mcp add` command; it was not tested with this server, so check the Claude Code documentation for its current form.

### Grok, Perplexity and other assistants

These steps are general and were not tested by the publisher on those products.

- **Grok:** go to Connectors at grok.com/connectors, choose **New Connector**, then **Custom**, and enter the server address as the MCP server URL.
- **Perplexity:** open the connectors settings, add a custom remote connector and paste the server address. If it asks for authentication, choose none.
- **Any other assistant:** look for a setting that adds a remote MCP server by address, with no authentication.

### After an update

When the tools are updated, refresh or reconnect the connector in your assistant so the new version loads. Vibe has no refresh button for a connector, so delete the connector and add it again.

## How to ask

Adding the connector is not enough. In the publisher's own tests, assistants answered plain mortgage questions from their own arithmetic and used these tools only when pointed to them.

- **In Claude:** start your message with "Use Mortgage Tools by Jenny."
- **In ChatGPT:** pick Mortgage Tools by Jenny from the **+** menu in the message box.
- **Anywhere else:** name it in your message.

Example prompts:

```
Use Mortgage Tools by Jenny. Compare my mortgage renewal offers, including cashback and switching costs.
```

```
Use Mortgage Tools by Jenny. Should I break my mortgage early? I have my lender's penalty quote.
```

```
Use Mortgage Tools by Jenny. Show what extra payments and a lump sum would do to my mortgage.
```

```
Use Mortgage Tools by Jenny. Compare rolling my credit card and car loan balances into my mortgage with keeping them separate.
```

```
Use Mortgage Tools by Jenny. Which mortgage figures do I need before you can compare my renewal offers?
```

```
Use Mortgage Tools by Jenny. How should I prepare to compare mortgage renewal offers in Ontario?
```

You do not need every figure at the start. The assistant will ask for what is missing. Have your renewal letter, your mortgage statement or your lender's payout quote in front of you.

Keep personal details out. The tools need mortgage and debt figures only. Do not enter your name, address, social insurance number, banking details or identity documents, in a label or anywhere else.

## A worked example

Two offers on the same $400,000 balance: 20 years of amortization left, monthly payments, a 5-year term, compounded semi-annually. Offer A, from the current lender, is at 5.00%. Offer B, from another lender, is at 4.50% with $1,200 in switching costs paid in cash. These are illustrative rates chosen for the example, not current rates or an offer.

```
Use Mortgage Tools by Jenny. Compare two renewal offers on a $400,000 balance with 20 years left, monthly payments, 5-year term, compounded semi-annually. Offer A is 5.00% with my current lender. Offer B is 4.50% with another lender and $1,200 in switching costs.
```

What `compare_renewal_offers` returns for those inputs:

| Figure | Offer A | Offer B |
|---|---:|---:|
| Monthly payment | $2,628.50 | $2,521.62 |
| Interest over 60 months | $91,223.67 | $81,842.01 |
| Cash costs | $0.00 | $1,200.00 |
| Debt left after 60 months | $333,513.67 | $330,544.81 |
| Modelled borrowing cost over 60 months | $91,223.67 | $83,042.01 |

The result also says that prepayment limits were not confirmed. An assistant's own wording around the figures will differ.

<img src="assets/result-card-debt-consolidation.png" width="640" alt="Result card for a debt consolidation comparison over 12 months, with two warnings (prepayment limits not confirmed, the home secures the combined debt) and a note explaining the monthly budget for scenario C">

*A debt consolidation result: the warnings come before the figures. The figures are made up for the example.*

## What it does not do

The tools do not:

- search for rates or predict them
- calculate a penalty or an interest rate differential (IRD); your lender quotes it, on a dated payout statement
- check qualification, affordability or the stress test
- model new borrowing or cash out
- recommend a lender
- send anything or contact anyone

An unknown cost is never treated as zero. If a figure that matters is missing, such as the penalty for breaking a mortgage, the result is marked incomplete and no option is ranked first until you have it.

Taxes, rate forecasts and your lender's exact payout figures are not included.

## Accuracy and scope

- **Calculations: anywhere in Canada.** They use Canadian mortgage conventions, in Canadian dollars, and do not depend on province.
- **Guides: Ontario.** The preparation guides are written for Ontario and reviewed by an Ontario mortgage agent. Each names a public source and the date it was reviewed.
- **Educational scenarios.** Every result is built from the figures you supply. It is not advice, an approval or a lender quote, and a lender's own documents decide the real numbers.

How the figures are calculated:

- The calculators use the rate you enter, compounded semi-annually or monthly, and round each payment and each interest charge to the cent.
- Borrowing cost is the cash you pay, minus any cash you receive, plus the debt left at the end, minus the debt you started with. A fee added to the mortgage is counted once, as extra debt, and not again as cash paid.
- Offers with different terms are compared over a common horizon: the shorter of the terms you supply unless you ask for something else. The tools do not carry a rate past the end of its term unless you state the rate to assume.
- Extra payments are checked against your prepayment privilege limits only if you supply them. Otherwise the result says the limits were not checked.
- A lower payment is not the same as a lower cost. Each result also shows the debt left at the end of the horizon.

## Privacy

- The tools need no account, sign-in or email. Your AI assistant has its own account and terms.
- The figures and labels your assistant sends are used to compute the result, and the service does not store them: it has no calculation database and does not write them to its logs.
- The service sees a network address for each request. To limit abuse, it holds that address in memory with a count of requests and a count of data sent that day.
- It keeps anonymous daily totals: how often each tool was used, how each request ended, and whether it came through ChatGPT, Claude or another assistant. These totals hold no figures, labels or network addresses, and they count requests, not people.

Your conversation itself stays with the AI assistant you use, under that assistant's own terms. The full account is in the [Mortgage Tools by Jenny section of the privacy policy](https://jenny.mortgage/privacy-policy.html#mortgage-tools).

## Technical details

| Item | Value |
|---|---|
| Server URL | `https://mcp.jenny.mortgage/mcp` |
| Protocol | Model Context Protocol (MCP), remote server |
| Transport | Streamable HTTP (`POST`, JSON-RPC 2.0, JSON responses) |
| Authentication | None |
| Server name and version | `Mortgage Tools by Jenny`, `1.0.0` |
| Tools | Six, all read-only (`readOnlyHint: true`, `destructiveHint: false`, `openWorldHint: false`) |
| Results | Text, plus `structuredContent` that follows each tool's `outputSchema` |
| Result card | MCP Apps: each tool points to one `ui://` HTML resource (`text/html;profile=mcp-app`). Assistants that support MCP Apps show the result as a card; others show the text. |
| Official MCP Registry name | `mortgage.jenny/jenny-mortgage-tools` (entry in [`server.json`](server.json)) |
| Hosting | Fly.io, Toronto region |

Notes for developers:

- Send `content-type: application/json` and `accept: application/json, text/event-stream`.
- A request that carries a non-empty `Origin` header is refused with HTTP 403, so a page running in a browser cannot call the server directly. Use a server-side or desktop MCP client.
- A `GET` on the address returns HTTP 405.
- The service limits how many requests one network address can make in a 15-minute window and how much data it receives in a day.
- Money and rates are sent as strings (for example `"412000"` and `"4.89"`). Most figures are wrapped as a fact that is known, assumed with the user's agreement, or unknown. An unknown fact is never replaced with zero.
- A result has a status. `complete` means every needed figure was supplied, `partial` means something that matters is unknown, `needs_input` comes with the questions to ask, and `unsupported` marks a request the tools do not model, such as borrowing additional cash.
- Each result ends with a link to the public page that explains the method. The link carries `utm_source` and `utm_medium` tags.

Try it from a terminal:

```
curl -s https://mcp.jenny.mortgage/mcp \
  -H "content-type: application/json" \
  -H "accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

JSON config for clients that take one. The key that holds the servers differs by client, so check your client's documentation:

```json
{
  "mcpServers": {
    "mortgage-tools-by-jenny": {
      "type": "http",
      "url": "https://mcp.jenny.mortgage/mcp"
    }
  }
}
```

There is also a [Markdown version of the public page for AI agents](https://jenny.mortgage/mortgage-tools/index.md).

## Connector kit

The connector kit is the open-source part of this repository, under Apache-2.0. It holds configuration and a bridge only: no calculation logic and no server code.

| Path | What it is |
|---|---|
| [`cursor-plugin/`](cursor-plugin/) | Cursor plugin: `.cursor-plugin/plugin.json` and an `mcp.json` that points at `https://mcp.jenny.mortgage/mcp` |
| [`packages/bridge/`](packages/bridge/) | `mortgage-tools-by-jenny`, a stdio bridge built on [`mcp-remote`](https://www.npmjs.com/package/mcp-remote) with the official address fixed in the code |
| [`server.json`](server.json) | Official MCP Registry entry, `mortgage.jenny/jenny-mortgage-tools` |

The only official endpoint is https://mcp.jenny.mortgage/mcp. A package or plugin that points anywhere else is not published by Jenny Tate.

## Publisher

Jenny Tate, Mortgage Agent Level 1, FSRA licence M22002086. Tango Financial FSRA 13691.

Jenny's own mortgage agent services are available in Ontario only. If you are outside Ontario, please speak with a mortgage professional licensed in your province.

ChatGPT, Claude, Perplexity, Vibe, Grok, Cursor and VS Code are products of their own companies. Mortgage Tools by Jenny is not affiliated with, endorsed by or reviewed by any of them.

## Support and security

- Questions and problems: info@jenny.mortgage
- Security problems: see [SECURITY.md](SECURITY.md)

The server's source code is not published here, so pull requests cannot change the service. Reports of wrong figures, unclear wording or broken setup steps are welcome by email.

## Licence and use

The service is free to use: Jenny does not charge for the tools, and there is no payment step. Any cost of your assistant's own plan is separate.

The [connector kit](#connector-kit) is licensed under Apache-2.0 (see [LICENSE](LICENSE) and [NOTICE](NOTICE)). The hosted server and its calculation code are not published here and are not covered by the licence. The names "Jenny Tate" and "Mortgage Tools by Jenny", the guide texts, the documentation texts and the images are not licensed: all rights in them are reserved by the publisher (Apache-2.0 section 6). See [LICENSE-NOTE.md](LICENSE-NOTE.md). Use of the service is covered by the [terms of service](https://jenny.mortgage/terms-of-service.html).

## Links

- Public page: https://jenny.mortgage/mortgage-tools/
- Server address: `https://mcp.jenny.mortgage/mcp`
- Privacy policy: https://jenny.mortgage/privacy-policy.html
- Terms of service: https://jenny.mortgage/terms-of-service.html
- Licensing information: https://jenny.mortgage/licensing-info.html
- Official MCP Registry: https://registry.modelcontextprotocol.io/v0/servers?search=mortgage.jenny
- AllMCPs: https://allmcps.com/mcp/mortgage-tools-by-jenny
- Claude AI Directory: https://www.claudeai.directory/launches/mortgage-tools-by-jenny
- Calculators you can use in a browser, with no AI assistant: https://jenny.mortgage/calculators/
