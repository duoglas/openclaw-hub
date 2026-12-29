---
title: "7 月 24 日定制评测｜训练材料里见过的题，怎样从验收题中识别出来？"
description: "从开放模型定制案例延伸到样本管理。提供一个本地 Python 练习，用来源编号识别改写后仍来自同一材料的题目，并解释检查的局限。"
pubDate: 2026-07-24
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "zh"
---

[NVIDIA 7 月 14 日的定制案例](https://blogs.nvidia.com/blog/nemotron-open-models-ai-trust-control-customize/)涉及从通用模型走向特定任务。做内部验收时，即使训练题和测试题没有一个字相同，也值得检查它们是否来自同一份原始材料。

## 换一句问法，材料还是原来那份

假设训练题问“蓝杉公司哪年成立”，测试题改问“蓝杉公司创立年份”。两题都从资料 `doc-7` 提取。只按题目文字查重，会把后者当成新材料。

```python
known = {"doc-7", "doc-8"}
exam = [("q1", "doc-7"), ("q2", "doc-9"), ("q3", None)]
for question, source in exam:
    label = "unknown" if not source else "shared" if source in known else "new-id"
    print(question, label)
```

结果依次为来源重合、新编号和未知。`new-id` 不等于内容一定新，因为同一材料可能被重复登记。来源未知的题也不要直接判定独立。先定义你要测试的是复述旧资料，还是处理真正没见过的内容。
