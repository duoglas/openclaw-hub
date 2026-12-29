---
title: "When an AI cache cuts the bill but raises the cost per successful task"
description: "Calculate how many cache hits cover your monthly fees, then test whether retries and fewer verified completions erase the savings. Includes a Python calculator."
pubDate: 2026-12-31
tags: ["cost-optimization", "ai-agent", "case-study", "production"]
author: "Kuoo Team"
lang: en
---

A team is deciding whether to keep a response cache. The model bill fell from $100 to $70. The cache itself costs $26. Would you renew it for a $4 saving?

Before answering, ask how many jobs actually got done. In the worked example below, the cheaper system costs more per successful task. All prices and outcomes are illustrative, not vendor quotes or production measurements. The percentage in the legacy URL is not a savings target.

## Calculate the value of a hit

Assume 10,000 tasks per month. Without caching, each task makes one model call costing $0.01. With caching, every task incurs a $0.0002 lookup. A hit reuses a complete answer and avoids the call. A miss requires one call. Hosting the cache adds $24 a month. Other costs stay the same.

| Monthly charge | No cache | 3,000 hits |
|---|---:|---:|
| Model calls | $100 | $70 |
| Cache hosting | $0 | $24 |
| Lookups, including misses | $0 | $2 |
| Total | $100 | $96 |

The lookup bill is based on 10,000 attempts, not 3,000 hits. To recover the $26 overhead you need to avoid 2,600 one-cent calls. At **26% hits you break even**. Saving money requires more than that.

Volume matters even at an unchanged hit rate. With only 2,000 tasks next month, the most you can avoid is $20 in model charges. No hit rate will cover the $24 fixed fee.

## Set a second threshold for completed work

Suppose the same evaluation set yields 9,200 verified successes without caching and 8,500 with caching. These counts are deliberately chosen to expose a failure mode. They do not establish that caching caused a drop in quality.

| Measure | No cache | With cache |
|---|---:|---:|
| Spend per original task | 1.000¢ | 0.960¢ |
| Spend per verified success | 1.087¢ | 1.129¢ |

The monthly bill falls by 4%, but cost per verified success rises by about 3.91%, using unrounded values. At $96 the cached system needs at least `9,200 × 96 / 100 = 8,832` successes to match the old unit cost. That still leaves 368 fewer completed jobs. Decide separately how much quality loss, if any, is acceptable.

## Run the calculator

Save this as `cache_cost.py` and run `python3 cache_cost.py`. Prices are in dollars. Use `extra` for additional paid calls made only by the cached system, such as a fallback when a cached answer fails validation. The baseline assumes exactly one paid call per task.

```python
from decimal import Decimal as D, ROUND_CEILING

def compare(n, hits, before, after, extra=0, *,
            call='0.01', fixed='24', lookup='0.0002'):
    if not all(type(v) is int for v in (n, hits, before, after, extra)):
        raise ValueError('counts must be integers')
    if n <= 0 or extra < 0 or not all(0 <= v <= n for v in (hits, before, after)):
        raise ValueError('invalid counts')
    c, f, q = map(D, (call, fixed, lookup))
    if not all(v.is_finite() for v in (c, f, q)) or c <= 0 or min(f, q) < 0:
        raise ValueError('invalid prices')
    base = n * c
    cached = (n - hits + extra) * c + f + n * q
    needed = int(((f + n * q) / c).to_integral_value(rounding=ROUND_CEILING)) + extra
    def cents(cost, successes):
        return f'{100 * cost / successes:.3f}' if successes else 'undefined'
    return (f'{base:.2f}', f'{cached:.2f}', needed,
            cents(base, before), cents(cached, after))

print(compare(10000, 3000, 9200, 8500))
print(compare(10000, 3000, 9200, 8500, extra=400))
```

The first two values are monthly dollars before and after caching. The third is the minimum hit count to avoid increasing total spend, rounded up to a whole hit. If it exceeds the number of tasks, break-even is impossible. The last two values are cents per verified success, or `undefined` if there were no successes.

```text
('100.00', '96.00', 2600, '1.087', '1.129')
('100.00', '100.00', 3000, '1.087', '1.176')
```

In the second run, 400 extra calls consume the entire $4 saving. They belong on the bill but not in the count of original tasks. Increasing both counts would make retries look like new demand.

## What to measure before renewing

**Check which requests hit.** If short, cheap questions repeat and expensive document requests rarely do, the average price across all traffic overstates the value of a hit. Replay a permitted sample of public questions with caching disabled. Price the input and output tokens for the subset that would have hit, then compare that avoided cost with the cache bill.

**Check what the provider calls a cache.** A discounted prompt prefix still requires generation. Count only the discount on eligible input tokens, not the price of an entire answer. This calculator assumes full-response reuse.

**Check where stale answers go.** Start with public, versioned material. Invalidate entries when the source changes. Do not reuse account-specific results across customers just because their questions match. Track rejected hits and the paid calls they trigger.

**Check the denominator.** Use the same acceptance rule and observation window on both sides. The [ticket reconciliation exercise](/en/blog/ai-agent-monitoring-what-we-track-how-we-alert/) shows why a timeout can conceal a successful write and an acknowledgement can conceal a missing one. If observation coverage differs substantially, reconcile the missing outcomes before comparing the two costs.
