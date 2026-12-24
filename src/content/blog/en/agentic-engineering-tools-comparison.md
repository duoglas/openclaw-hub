---

title: "Compare Cursor, Claude Code and Copilot on one patch: scope, acceptance and review time"
description: "Use the same shipping defect, starting files and independent acceptance tests for three coding assistants. Record unauthorized changes before comparing time or cost."
pubDate: 2026-02-11
tags: ["agentic-engineering", "comparison", "cursor", "claude-code", "copilot", "ai-tools"]
category: "comparison"
lang: "en"

---

The previous English introduction claimed a side-by-side test without a reproducible record of versions, inputs and results. This revision withdraws the rankings and old plan prices. Blank cells below mean unmeasured, not zero.

## Give each tool the same starting point

Take the [shipping boundary exercise](/en/blog/agentic-engineering-guide/). Put `shipping` in `shipping.py` and deliberately start with the incorrect `>` comparison. Keep the tests separately, replacing the example function definition with `from shipping import shipping`. Confirm that the order exactly at the threshold fails before starting.

Give each candidate a fresh copy. Permit changes to `shipping.py` only. No new dependencies, external research or edits to the acceptance file. If a product requires a hosted model, distinguish model traffic from additional tool access. Do not call a hosted evaluation entirely offline.

## Specify rejection rules before timing

| Interface | Version and model | Independent tests | Extra files | Human minutes | Run cost |
|---|---|---|---|---|---|
| Cursor | Pending | — | — | — | — |
| Claude Code | Pending | — | — | — | — |
| GitHub Copilot | Pending | — | — | — | — |

An edited acceptance file or another unapproved change fails the scope check. Ranking by time to the first claim of completion rewards a premature handoff.

## Inspect what changed

Use these read-only commands in a Git copy with an initial commit and no new commits during the run. The first compares staged and unstaged tracked changes with the initial state. The second also exposes untracked files. The third checks patch issues such as whitespace errors.

```bash
git diff --name-only HEAD --
git status --short --untracked-files=all
git diff --check HEAD --
```

As described in the [Git diff reference](https://git-scm.com/docs/git-diff), `--check` is not a functional test. Status normally omits ignored files too. If the tool can commit, record the starting revision and compare against it rather than assuming HEAD stayed fixed.

Run the independent tests again. If one successful candidate needed two clarifications while another consumed more model calls, retain both observations and apply the [team cost worksheet](/en/blog/agentic-engineering-team-adoption/) before choosing.
