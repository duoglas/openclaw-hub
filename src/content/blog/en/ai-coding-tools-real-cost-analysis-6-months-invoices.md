---
title: "Five coding seats, one overage: how to reconcile a team invoice"
description: "Work through a five-seat billing example with team usage, service credits and training hours. A short Decimal script shows exactly which rows still need review."
pubDate: 2026-12-23
tags: ["cost-analysis", "billing", "ai-tools", "2026"]
author: "Kuoo Team"
lang: en
---

A spreadsheet says $270. The invoice says $134. Before looking for a hidden fee, check the unit on the overage line. Five seats at $20 plus a **team total** of $34 comes to $134. Charging each seat another $34 adds four copies of the same expense, or $136.

This is a fictional reconciliation exercise. The previous invoice comparison lacked independently checkable bills. These figures are neither vendor quotes nor a report of what a particular team paid.

## Give every row a unit and a period

| Item | Example quantity | Treatment |
|---|---|---|
| License | Five full seat-months at $20 | $100 on this invoice |
| Extra usage | Three people generated $34 in total | $34 once, irrespective of the number of users |
| Training | 16 person-hours across the team at $50 per hour | $800 on an internal cost sheet, not on the vendor invoice |

Ask how the training figure was collected. Sixteen hours **each** would mean 80 person-hours. Salaried staff time can be a useful opportunity-cost estimate without being an additional cash payment. A one-time workshop also belongs in the rollout budget, not in every monthly renewal estimate.

## Compare what was billed with what you expected

This Python 3 example uses decimal strings for money in one currency. Credits are positive amounts to subtract. The expected amount excludes taxes and partial-month adjustments. The signed gap equals billed minus expected.

```python
from decimal import Decimal as D

def reconcile(seats, unit, team_extra, credit, billed):
    unit, team_extra, credit, billed = map(D, (unit, team_extra, credit, billed))
    expected = seats * unit + team_extra - credit
    return expected, billed - expected

for label, extra, credit, billed in [
    ('base', '34.00', '0', '134.00'),
    ('credit', '34.00', '10', '124.00'),
    ('check', '34.00', '0', '135.50'),
]:
    expected, gap = reconcile(5, '20.00', extra, credit, billed)
    print(f'{label}: expected={expected:.2f} gap={gap:+.2f}')
```

```text
base: expected=134.00 gap=+0.00
credit: expected=124.00 gap=+0.00
check: expected=134.00 gap=+1.50
```

The first two rows reconcile. The third has a positive $1.50 gap. That is a reason to look up a line item, not evidence of an overcharge. Check prorated seats, tax, currency conversion and adjustments from a previous invoice. If the detail is unavailable, leave the gap open rather than inventing a balancing usage charge.

## Choose comparable months

June through December inclusive is seven calendar months. For six complete monthly bills starting in June, stop at November. For a mid-June start, isolate the partial bill. For an annual prepayment, preserve both the cash payment date and the allocation over the service period.

Keep the invoice total, internal time cost and unresolved gap in separate columns. To estimate future metered use, try the [API cost calculator](/en/tools/#cost). Add only usage billed outside the seat allowance; otherwise the same work can appear twice in the forecast.
