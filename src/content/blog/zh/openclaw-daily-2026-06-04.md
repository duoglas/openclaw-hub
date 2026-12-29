---
title: "6 月 4 日 CVPR 资料整理｜从同一段模拟视频截十帧，算十个独立案例吗？"
description: "根据 NVIDIA 对虚拟世界训练研究的介绍，练习按来源场景分组。附可本地运行的 Python 例子，查出训练与测试清单里共享的场景编号。"
pubDate: 2026-06-04
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "zh"
---

[NVIDIA 的 CVPR 研究概览](https://blogs.nvidia.com/blog/cvpr-research-grasping-driving-agent-training/)谈到虚拟世界中的训练。读这类材料时，可以先问样本是按图片、片段还是独立场景计数。下面用自造编号演示检查方法，不描述原论文实际的数据划分。

## 找出跨清单的场景

每行由场景编号和帧号构成。两份清单里的帧号全都不同，仍可能来自相同的原始场景。

```python
train = [("room-a", 1), ("room-b", 2)]
test = [("room-a", 8), ("room-c", 9)]
shared = {scene for scene, _ in train} & {scene for scene, _ in test}
print(sorted(shared))
```

输出是 `['room-a']`。把测试集里的 `room-a` 换成 `room-d`，结果才变成空列表。如果目的是评估从未见过的房间，第一版不符合条件。

若目标恰好是同一房间里不同视角的识别，两边共享场景并非错误。先说明测试问题，再决定按什么键分组。空交集也不保证内容全新，两个编号仍可能指向同一份素材。
