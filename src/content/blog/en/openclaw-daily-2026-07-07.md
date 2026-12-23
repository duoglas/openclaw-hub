---
title: "July 7 catalog maintenance: keep later releases out of an earlier availability list"
description: "Replay two dated Bedrock announcements with a short Python program. Test the cutoff day and distinguish selected additions from a complete historical catalog."
pubDate: 2026-07-07
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

[AWS’s June 1 announcement](https://aws.amazon.com/cn/blogs/machine-learning/openai-models-and-codex-on-amazon-bedrock-are-now-generally-available/) confirmed GPT-5.5, GPT-5.4 and Codex. [Amazon’s later rolling update](https://www.aboutamazon.com/news/aws/bedrock-openai-models) places three GPT-5.6 variants on July 9. A reconstruction as of July 7 must exclude that later entry.

## Replay selected additions only

```python
from datetime import date
rows = [("2026-06-01", "GPT-5.4"), ("2026-06-01", "GPT-5.5"),
        ("2026-07-09", "Sol"), ("2026-07-09", "Terra"), ("2026-07-09", "Luna")]
cutoff = date.fromisoformat("2026-07-07")
print([name for day, name in rows if date.fromisoformat(day) <= cutoff])
```

The output contains two GPT models. Move the cutoff to July 9 and three more names appear. Codex is treated as a tool and excluded from the model rows.

This program answers which selected additions had been announced. It omits other models, suspensions and retirement events. Reconstructing actual access also requires end dates, region and account conditions.
