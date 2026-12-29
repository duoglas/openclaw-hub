---
title: "Did AI review catch anything new? Count issues, not comments"
description: "Use a five-issue example to separate duplicate comments, confirmed findings and missed cases. Compare an independent review with a review assisted by AI."
pubDate: 2026-12-31
tags: ["code-review", "ai-tools", "automation", "production", "2026"]
author: "Kuoo Team"
category: "review"
lang: en
---

A bot leaves six comments on a pull request. The reviewer fixes two lines. How many problems did the bot catch that the reviewer would otherwise have missed?

The comment count cannot answer that. Start with a list of distinct issues and a rule for matching comments to them. The previous six-month totals on this page disagreed with the itemized table. This example replaces those figures with a synthetic exercise, not a claim about a production team.

## Decide what you are comparing

For an independent comparison, give the reviewer and the tool the same frozen change, requirements and test results. Hide each side's notes until both finish. If the reviewer has already seen the bot's suggestions, measure the combined workflow instead. You can still time it, but you cannot tell what the reviewer would have spotted unaided.

Ask a separate adjudicator to check disputed findings against the requirements. Count two comments as one issue if the same underlying correction resolves both. Keep a record of rejected suggestions and unresolved cases rather than deleting them.

## Try a small review ledger

Imagine a reporting change with five known acceptance failures. Assign IDs before scoring. A later test run can reveal a miss by both reviewers; without that independent reference you cannot count the last row.

| ID | Expected behavior | Bot found | Reviewer found |
|---|---|---|---|
| A | Include the final day of the month | Yes | Yes |
| B | Show an empty state when there are no rows | Yes | No |
| C | Preserve leading zeros in exported IDs | Yes | Yes |
| D | Keep the user's chosen sort order | No | Yes |
| E | Use the account time zone for midnight | No | No |

The bot mentioned A three times, B once and C once. Its sixth comment was a rejected formatting suggestion. Only the five confirmed mentions enter the issue sets below. Save as `review_counts.py` and run `python3 review_counts.py`.

```python
known = set('ABCDE')
mentions = ['A', 'A', 'A', 'B', 'C']
bot = set(mentions)
human = set('ACD')
assert (bot | human) <= known
parts = [bot & human, bot - human, human - bot, known - (bot | human)]
assert sum(map(len, parts)) == len(known)
for label, ids in zip(['both', 'bot only', 'human only', 'neither'], parts):
    print(label, ''.join(sorted(ids)) or '-')
print('combined', len(bot | human), 'of', len(known))
```

```text
both AC
bot only B
human only D
neither E
combined 4 of 5
```

The bot added one confirmed finding to the independent review. Repeating its comment about A ten more times would not change that. Remove B from the bot's list: combined coverage falls to three, and B joins E in the missed group. That is a useful check on your spreadsheet or script.

## Measure the cost of reading the comments

Record active reading time, time spent dismissing invalid suggestions and verification time. Keep elapsed time from opening the pull request to approval in a separate column. An overnight wait can disappear without saving anyone eight hours of work.

For a pilot, report additional confirmed issues by severity, the number of suggestions dismissed, and reviewer minutes per change. If no extra issue is found, report that explicitly instead of dividing minutes by zero. A sample with a known answer key can measure misses; ordinary production comments alone cannot establish how many defects escaped.

Before automating a merge decision, inspect cases like D and E. A reviewer supplied a requirement the bot missed, and a test supplied one both missed. A clean comment thread is not evidence that the change meets every requirement.
