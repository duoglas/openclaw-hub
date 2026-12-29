---
title: "An AI incident timeline needs more than one clock"
description: "Reconcile detection, containment and closure times in a fictional data exposure exercise. Use a short Python check to catch a midnight boundary or an incorrect offset."
pubDate: 2026-12-25
tags: ["incident", "post-mortem", "security", "ai-agent", "2026"]
author: "Kuoo Team"
lang: en
---

**Correction:** The earlier account called this a verified incident lasting 14 hours and 23 minutes. Its timestamps did not support that duration. We withdraw the incident claim and the affected-user counts. This page now describes a fictional exercise. The old address is retained for existing links.

A support assistant places a restricted report in a shared workspace. Access to the assistant is revoked at 09:00, but the report remains accessible through a separate link until 09:40. Which time should the incident report call containment?

The answer depends on the boundary. Revocation can stop the assistant from creating another report. It does not automatically withdraw an existing copy. Record those events separately.

## Start with an evidence ledger

The following is a constructed timeline, not customer data. All times use UTC+08:00. The example assumes the shared link is the only copy identified in the exercise.

| Time | Observation | What the observation supports |
|---|---|---|
| Nov 12, 14:30 | Report became readable in a shared workspace | Start of the known access window |
| Nov 13, 06:00 | Alert opened | Detection, not necessarily first access |
| Nov 13, 09:00 | Assistant access revoked | The original publishing path was disabled |
| Nov 13, 09:40 | Link withdrawn and a controlled read denied | The known shared link was contained |
| Nov 13, 11:23 | Review closed | Administrative closure |

If the only evidence were the assistant's query log, even the first row would need a different label. A query can read data without delivering a result to another person. Do not count all retrieved rows as exposed people or all workspace members as confirmed viewers.

## Check the arithmetic

Save as `timeline.py` and run `python3 timeline.py`. Each timestamp includes its offset. An event can be recorded in another time zone as long as its offset is correct.

```python
from datetime import datetime

def elapsed(start, end):
    a, b = map(datetime.fromisoformat, (start, end))
    if a.utcoffset() is None or b.utcoffset() is None or b < a:
        raise ValueError('check event order and offsets')
    minutes = int((b - a).total_seconds() // 60)
    h, m = divmod(minutes, 60)
    return f'{h}h {m:02d}m'

start = '2026-11-12T14:30+08:00'
for label, time in [('detected', '06:00'), ('revoked', '09:00'),
                    ('contained', '09:40'), ('closed', '11:23')]:
    print(label, elapsed(start, '2026-11-13T' + time + '+08:00'))
```

```text
detected 15h 30m
revoked 18h 30m
contained 19h 10m
closed 20h 53m
```

The known link stayed available for another 40 minutes after revocation. Detection to link containment took 3 hours and 40 minutes. Both are useful measurements; neither is the total time to close the review.

## Leave unknowns visible

Keep separate columns for potential recipients, confirmed viewers and accounts for which evidence is missing. A missing access log is not proof of zero views. A denied test read is evidence about that link and account, not proof that no other copies exist.

For an actual incident, use the organization's incident process, preserve the required records and involve the responsible security and privacy teams. Use references to protected evidence rather than publishing reports, screenshots or personal details. If a new copy is identified later, add a new containment event and revise the scope instead of silently changing the first timestamp.
