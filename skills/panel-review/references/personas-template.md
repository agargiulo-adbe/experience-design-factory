# Writing panel personas (blind portraits)

Personas drive the review: a weak portrait gives a generic verdict. Each portrait comes from **public
sources** (press, the company's own pages, the person's talks), plus Confidential material the
user supplied or internal sources only where `persona-research.md` allows it. The portrait is
**Confidential**. Named people are researched only with POCL approval (see the Data envelope in
`SKILL.md`); when it is for roles, write the role as a
person with a seat, a scorecard and a history.

One file, one `##` per persona, 4–6 personas: the person in the room, then the people the
artifact gets forwarded to (their manager, the owner of the data or the system, the business
owner, the adjacent team or the regulator's voice when relevant).

```
# Panel personas — <artifact> (Confidential)
Sources: <where the facts come from, with date>. Internal facts only where persona-research.md allows them.

## <Name or seat> — <role>, <organization>
- Career in two lines (dates, previous roles, education if it shapes the lens).
- Seat: what they own, what they are measured on, who they report to.
- What makes them win: the outcome or KPI that gets them promoted.
- What irritates them: words, promises, past proposals, vendor habits.
- What they already saw from us and how it ended.
- Lens: financial · operational · growth · risk · technical (pick one or two).
- Decides: budget / how we work / nothing but influences <who>.
```

Rules:
- Facts come from the research procedure in `persona-research.md`; each carries its date and source inline.
- Facts with dates; no judgement of the person, no speculation about private life.
- Forbidden vocabulary for this audience (a regulator's decision, a past incident, a word the
  sponsor dislikes) goes in a final `## Vocabulary` section, stated as fact + date.
- Portraits of real people are **internal material**: keep them out of the artifact and out of
  anything public (in a git repo: under an ignored path, and say so in the adapter).
- A derived persona (no research possible) is still a full portrait; the verdict is marked
  `⚠️ DERIVED PERSONAS` so nobody mistakes it for the researched version.
