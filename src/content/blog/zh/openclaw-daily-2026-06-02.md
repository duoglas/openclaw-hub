---
title: "6 月 2 日云端模型档案｜Bedrock 上的 GPT-5.5、GPT-5.4 与 Codex，应该验哪一项？"
description: "核实 AWS 的 6 月 1 日正式可用公告，把模型推理、编码工具和账户开通拆开。用一个小型验收任务确定迁移前还缺哪些证据。"
pubDate: 2026-06-02
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "zh"
---

[AWS 6 月 1 日的公告](https://aws.amazon.com/cn/blogs/machine-learning/openai-models-and-codex-on-amazon-bedrock-are-now-generally-available/)列出 GPT-5.5、GPT-5.4 和 Codex 在 Amazon Bedrock 正式可用。前两项是模型，第三项是编码工具。把三者并列写在“模型”下，会让验收的人不知道应该检查一次请求还是一套工作流。

## 把一条迁移需求拆成两个交付物

以“找出列表中重复的商品编号”为例。给出 `A, B, A, C, B`，约定只报重复项，每个编号只返回一次，按首次出现顺序排列。推理入口的最低验收是得到 `A, B`，并能确认实际使用的型号。

编码工具的交付则是一段能处理任意列表的实现和测试。再给 `B, A, A, B`，正确顺序是 `B, A`。按第二次出现时间输出会得到错误顺序。只靠第一组输入看不出这个问题。

最后核实目标区域和账户的实际可用性。公告可以给出起始日期，不能替某个团队完成迁移验收。
