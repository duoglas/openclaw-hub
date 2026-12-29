---
title: "A 50-seat AI coding pilot: how many developers came back?"
description: "Reconcile weekly activity across two coding tools, calculate repeat use and distinguish license costs from training time before renewing seats."
pubDate: 2026-12-31
tags: ["onboarding", "ai-tools", "training", "adoption", "2026"]
author: "Kuoo Team"
lang: en
---

Thirty people used the tool in week one. Thirty used it in week two. Did everyone come back? Not if ten of the second week's users were new.

This is a worked example for a hypothetical 50-seat pilot. The earlier account on this page gave inconsistent training costs and adoption figures. The numbers below are synthetic and do not describe an actual rollout.

## Freeze the eligible group

In this exercise all 50 developers have access throughout both weeks. Count someone as active if they complete at least one agreed coding exercise with passing tests that week. Installation and sign-in do not qualify. A different definition may suit your team, but keep it fixed across the comparison.

Use a stable pilot ID rather than collecting names, source files or prompts. Track late invitations separately. Someone without access for most of a week did not have the same opportunity to use the tool. An absence is not evidence of dissatisfaction.

## Reconcile overlapping tool reports

Week one had IDs 1 through 30. In week two, tool A reports 24 active developers and tool B reports 12. Six used both. If you add the two vendor totals, you overstate the number of people by six.

Run this example as `python3 pilot.py`. Python ranges exclude the upper endpoint.

```python
eligible = set(range(1, 51))
week1 = set(range(1, 31))
a = set(range(11, 35))
b = set(range(29, 41))
week2 = a | b
assert (week1 | week2) <= eligible
print('active', len(week1), len(week2))
print('both tools', len(a & b))
print('returned', len(week1 & week2))
print('new this week', len(week2 - week1))
print('not back', len(week1 - week2))
print('never active', len(eligible - (week1 | week2)))
```

```text
active 30 30
both tools 6
returned 20
new this week 10
not back 10
never active 10
```

Weekly activity is 30/50 or 60% in both periods. Repeat use among the original active group is 20/30 or about 66.7%. Ten people were active only in week one, another ten only in week two, and ten in neither week. Those groups need different follow-up questions.

Change B to `set(range(23, 35))`. Both vendors still report the same totals, but everyone on B also used A. The actual week-two count drops to 24. If the only data you are entitled to use are aggregate vendor totals, report the bounds instead: at least 24 people and at most 36. Do not invent an overlap.

## Put a price on the pilot without inventing cash savings

Assume 50 seats at $20 per month. Forty attendees spend one hour in training. The instructor spends another four hours preparing and teaching. At an illustrative $75 per person-hour, the breakdown is:

| Item | Calculation | First month |
|---|---|---:|
| Subscription invoice | 50 × $20 | $1,000 |
| Attendee time | 40 × 1 × $75 | $3,000 |
| Instructor time | 4 × $75 | $300 |
| Total including time | | $4,300 |

Only $1,000 is a license bill. The other $3,300 values staff time and may not create any incremental payroll expense. Likewise, two hours reportedly saved each week do not automatically reduce payroll. If the renewal case depends on cash savings, look for a canceled subscription, reduced overtime or an avoided contractor invoice.

## Decide what to check before renewal

Ask returning users which tasks they finished. Ask those who stopped whether setup friction, an unsuitable task or extra corrections got in the way. Check access and training availability for people who never started. A two-week snapshot is too little evidence to cut seats solely on inactivity.

To compare training formats, assign comparable tasks and equal observation windows. Record how people entered each group. A voluntary one-to-one clinic and a mandatory all-hands session attract different populations; a difference in repeat use alone cannot tell you which training caused it.
