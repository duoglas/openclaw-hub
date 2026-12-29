---
title: "7 月 7 日模型目录维护｜如何阻止未来的更新混进旧版可用清单？"
description: "以 Bedrock 两次正式可用公告为例，写一个按日期回放模型目录的 Python 小程序。测试截止日期、同日事件和不完整来源的边界。"
pubDate: 2026-07-07
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "zh"
---

[AWS 6 月 1 日公告](https://aws.amazon.com/cn/blogs/machine-learning/openai-models-and-codex-on-amazon-bedrock-are-now-generally-available/)确认 GPT-5.5、GPT-5.4 和 Codex 的正式可用状态。[Amazon 后来的滚动更新](https://www.aboutamazon.com/news/aws/bedrock-openai-models)中，GPT-5.6 三个型号对应的是 7 月 9 日。要重建 7 月 7 日的清单，后者还不能计入。

## 只回放两份材料中列出的新增项

```python
from datetime import date
rows = [("2026-06-01", "GPT-5.4"), ("2026-06-01", "GPT-5.5"),
        ("2026-07-09", "Sol"), ("2026-07-09", "Terra"), ("2026-07-09", "Luna")]
cutoff = date.fromisoformat("2026-07-07")
print([name for day, name in rows if date.fromisoformat(day) <= cutoff])
```

结果只有两个 GPT 型号。将截止日期调到 7 月 9 日，结果增加三个名称。Codex 在这里按工具处理，没有放入模型行。

这段代码只回答“所选公告中哪些新增项已经发生”。它没有覆盖其他型号、下线或暂停。若要回答某天能不能实际调用，还需加入失效日期、地区和账户条件。
