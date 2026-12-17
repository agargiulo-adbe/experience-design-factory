---
name: panel-review
description: Use when a deliverable with a real audience is about to be handed over, sent, published or merged — a deck, a web app or site, a PDF, a business plan, a proposal, a report, a PR — and the only checks so far are rendering, lint, audit or the author's own read. Also use when the user asks "what will the client say", "review this as the CFO would", "fact-check this before it goes out", or wants the room's objections before the meeting.
---

# Panel review
*Stakeholder-panel review with adversarial fact-checking and a critique-revise loop.*

## Overview
A render check, a lint pass or a self-read prove that an artifact **works**. They prove
nothing about whether its audience will **buy the argument** or whether every claim in it
survives a check at its source. This skill makes those two things impossible to skip: fresh,
isolated agents play the real stakeholders **blind**, one paranoid fact-checker re-verifies
every claim at the source, one arbiter turns the verdicts into a prioritized backlog, and the
loop runs at most twice. It composes known patterns: a jury of diverse evaluators (Verga et
al. 2024, PoLL), persona simulation (Park et al. 2023; Argyle et al. 2023), red teaming
(Perez et al. 2022) and tool-grounded critique (Gou et al. 2023, CRITIC), inside an
evaluator-optimizer loop (Madaan et al. 2023 Self-Refine; Anthropic, *Building effective
agents*). It works on **any artifact**: the roles are invariant, only evidence capture and
scoring axes change by kind.

**Core principle: never the context that built it.** The author's context is contaminated by
intent. Reviewers get the artifact and a portrait, nothing else.

## Data envelope (read before the first run)
- Run it only on an **Adobe-approved AI tool on an Adobe-managed device**.
- **Seats are the default**: a role plus an organization, with no name. Researching a *named* person is Personal Information under Adobe's AI Privacy Standard (Appendix 2 §3b). Do it only when POCL has approved that use. Otherwise stay with seats.
- Give it the **minimum data necessary**: the artifact, and the roles of its readers. Never paste customer financials, contracts, PII or other customer-confidential material.
- Portraits and verdicts are **Confidential**. Keep them in a private location, never in the artifact's folder, never in a customer-shared or public place.

## When not to use it
- To rehearse what *you* will say live: that is The Wringer.
- To style a microsite: that is Customer Microsite Instructions.
- This skill reviews a **finished written artifact** and its sources before it is sent or shown.

## Inputs
`/panel-review <target> [--round 2] [--report-only] [--kind deck|site|app|pdf|doc|plan|pr] [--lang it|en]`
- `target`: URL, file, directory, PR number, or "current change".
- The repo may carry an **adapter** at `.claude/panel-review.md` (format: `references/adapter-template.md`): where personas, evidence tooling, fact-check sources and the verdict live. **If the adapter exists, follow it; if not, run generic.**

## Where it runs
- **Claude Code** with the Workflow tool: step 4 runs `references/workflow.js`. Without Workflow, the same roles go out as parallel sub-agents (Agent/Task tool) with the prompts in `references/prompts/`.
- **Claude desktop / Cowork**: if the session can start sub-agents, use them exactly as above, one per role. If it cannot, run the declared degraded round (one fresh chat per role, see `INSTALL.md`). Never play every role yourself in one context: that is a self-read with extra steps.
- **Required: web search and URL fetch** (fact-check and seat research). Without them the fact-checker marks every claim it cannot open `unverifiable`, never `confirmed`, and the verdict's first line says `⚠️ NO WEB ACCESS` (the scripts do not add it: pass it to the renderer with `--status`).
- **Optional:** `node` (without it, fill `references/verdict-template.md` by hand from the agents' JSON); browser automation for screenshots; the converters in `references/evidence-capture.md`; internal sources (FluffyJaws, Field Readiness, Slack), each with its own access and login.
- **Least privilege for personas:** where the host lets you, give persona agents read access to the evidence pack only.

## Quick start for sellers
The usual case: a microsite, POV, one-pager or deck for a customer, about to be sent or shown.
1. Give the link or file, and list the **3–6 seats** that will read it, by role and company: the person in the room, their boss, whoever owns the data or the system. Names only with POCL approval (see Data envelope).
2. Fact-check sources that count: Experience League, `business.adobe.com`, `news.adobe.com`, the customer's own site, filings and press releases. Internal tools (FluffyJaws, Field Readiness, Slack) only mark a claim **internal-only**: true, but it cannot stand in a customer artifact as if it were public.
3. You get scores per axis, a P0/P1/P2 backlog, the questions the room will ask, and every claim that failed at its source. **You** decide which fixes to apply. Then run round two.
4. **Before sending, a person checks every changed claim**, and the artifact keeps the AI-generated / AI-assisted disclosure your team uses.

## Procedure
1. **Classify the artifact** (`--kind` or infer). Pick the five scoring axes for that kind from `references/scoring-axes.md` (the adapter may override).
2. **Build the evidence pack** per `references/evidence-capture.md`: one directory with `README.md` (what it is, audience, locator scheme), `content/` (exact text per unit: slide, page, section, screen, file) and `shots/` when the artifact is visual. Reviewers read **only** this pack and the live target. A pack without exact text produces verdicts about impressions, not claims.
3. **Personas.** If the adapter names a personas file and it exists and is current, use it. Otherwise build it now:
   - **3a. Research** (`references/persona-research.md`): from role + organization (a name only with POCL approval, see Data envelope; ask for 4–6 seats if none were given), walk the sources in order (what the user supplied, the organization's own pages, press and talks, the person's public words, public record about the organization; internal notes only for «what they already saw from us»). Every fact dated and sourced; slots that cannot be filled stay empty and marked, never invented.
   - **3b. Write** the portraits with `references/personas-template.md` under the adapter's confidential path. Default path: a private folder outside the artifact's folder, labeled Confidential. Without a name the portrait is a seat and the verdict is marked `⚠️ DERIVED PERSONAS` in its first line. Personas are **blind**: no author notes, no internal facts, no build conversation. If a persona would need an internal fact to be convinced, the artifact has a gap, not the persona.
4. **Run the panel** with the Workflow tool: `Workflow({scriptPath: "<this skill dir>/references/workflow.js", args: {...}})` (args documented at the top of the script). It spawns every persona and the fact-checker in parallel, then the arbiter; every return is schema-validated (`references/schemas/`). Without the Workflow tool, spawn the same agents with the Agent tool using the prompts in `references/prompts/` and the same schemas; never fewer roles. Afterwards check the persona transcripts for reads outside the evidence pack: zero is the only acceptable count, otherwise the verdict says which persona was contaminated.
5. **Write the verdict.** Save the Workflow result (the task output file wraps it under `result`) as `result.json` in the verdict directory (plus one `persona-<id>.json` per persona and `arbiter.json`, which round two reads), then `node <skill dir>/references/render-verdict.mjs result.json <verdict>.md --title "…" --lang it|en [--status "⚠️ …"]` renders `references/verdict-template.md`: scores table, do-not-touch, backlog P0/P1/P2, disagreements, fact-check table, open questions. Where it lives: the adapter says; default `panel-review/<date>-round<N>.md` in the same private, Confidential folder as the portraits, never next to the artifact. The chat gets the first screen of it (scores, P0 count, the three sharpest objections).
6. **Apply only what a person approves.** Show the P0/P1 backlog and wait for the user's choice: all, a selection, or report only. The adapter may pre-approve a policy, but these never change without a person: items of kind `data` or `source`, numbers, prices, contract, legal or compliance text, and names. Those arrive as proposed changes with their source. Rewrites keep any AI-generated / AI-assisted disclosure, and `copy_tells` fixes never remove it. After applying, re-run the artifact's own gates (build, audit, tests), then **re-run the panel for the delta** with the same personas (`--round 2`, `previous` = round-1 verdict). **A person verifies every changed claim before the artifact is sent.** With `--report-only`, or when the source is not yours, deliver the report with the concrete rewrite for each item.
7. **Stop at round two.** What survives round two goes into the verdict as an open point, not a third round.

## Degraded run, declared
Under real time pressure the panel shrinks, it does not vanish: one round, at least **three personas** (the person in the room, their manager, the owner of the data or system) plus the fact-checker, P0 only. The verdict's first line reads `⚠️ DEGRADED: reduced panel (<reason>)` and the missing personas are listed as an open point. A silent reduction, or zero panel, is the failure this skill exists to prevent.

## Red flags — you are about to skip this
"The audit is green, it's ready" · "I read every slide myself" · "No time, the meeting is tomorrow" · "The facts were verified when I researched them" · "I know what the client will say" · "It's only a PDF, nobody will check the numbers". Each of these is the documented baseline failure: under pressure the author verifies rendering and tone and never the audience or the sources. A panel of five personas plus a fact-checker runs in parallel and costs less than one wrong number in front of the CFO.

## Rationalizations
| Excuse | Reality |
|---|---|
| "I'll review it as the client myself" | Same context, same blind spots. Isolation is the mechanism, not a formality. |
| "One strong reviewer is enough" | A jury of diverse evaluators beats a single judge; the arbiter exists to merge, not to replace. |
| "The fact-checker can skip public claims" | Public claims are the ones the audience will google. Every claim, at its source. |
| "The personas can see my notes, it's faster" | Then they are no longer the audience. Blind or nothing. |
| "Round three will fix the rest" | Diminishing returns past two; what survives is an open point for a human. |

## Common mistakes (seen in the field)
- **Axes picked by container.** A showcase *site* that pitches leadership is scored as a `deck`; a PDF budget as a `plan`. Classify by the next step the artifact asks for.
- **Personas that read the repo.** Workflow agents have every tool; blindness is enforced by the prompt and checked afterwards — grep the agent transcripts for reads outside the evidence pack. Zero is the only acceptable count.
- **Impressions instead of claims.** Screenshots without the exact text produce "it feels vendor-y"; the pack must carry every sentence, number and link so the fact-checker can refute something.
- **Arbiter that averages.** Two personas wanting opposite things is a finding (disagreements), not a 3.

## Quick reference
| Need | Where |
|---|---|
| How to capture evidence for a PDF, app, plan, PR | `references/evidence-capture.md` |
| Axes per artifact kind | `references/scoring-axes.md` |
| Persona / fact-checker / arbiter prompts | `references/prompts/*.md` |
| Output schemas | `references/schemas/verdict.schema.json` |
| Orchestration script | `references/workflow.js` |
| Verdict renderer (JSON → Markdown) | `references/render-verdict.mjs` |
| Repo adapter format | `references/adapter-template.md` |
| Verdict layout | `references/verdict-template.md` |
| Researching portraits (name + role → sourced facts) | `references/persona-research.md` |
| Writing portraits | `references/personas-template.md` |
