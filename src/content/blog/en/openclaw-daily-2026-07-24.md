---
title: "July 24 evaluation hygiene: a rewritten question can still use familiar training material"
description: "Run a local Python exercise to check source identifiers across a customized model evaluation. Keep missing identifiers separate from apparently unseen sources."
pubDate: 2026-07-24
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

[NVIDIA’s July 14 customization examples](https://blogs.nvidia.com/blog/nemotron-open-models-ai-trust-control-customize/) discuss adapting general models to specific work. Even when no evaluation question matches a training question word for word, they may come from the same underlying document.

## Different wording, same evidence

Suppose a training question asks when Blue Cedar was founded. A test item asks for its year of incorporation. Both draw from `doc-7`. A text-only duplicate check may treat them as independent.

```python
known = {"doc-7", "doc-8"}
exam = [("q1", "doc-7"), ("q2", "doc-9"), ("q3", None)]
for question, source in exam:
    label = "unknown" if not source else "shared" if source in known else "new-id"
    print(question, label)
```

The results are shared, new identifier and unknown. A new identifier does not prove new material because one document can be registered twice. Missing provenance cannot be treated as independence either. Define whether the evaluation tests recall of familiar material or processing of genuinely unseen documents.
