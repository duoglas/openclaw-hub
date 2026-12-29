---
title: "智能体工程入门：让 AI 修改运费规则，如何证明它没把边界改错？"
description: "从一句容易误解的包邮需求开始，写出可复现的 Python 验收用例，故意引入一个边界错误，再检查测试是否真的能发现它。"
pubDate: 2026-02-11
tags: ["agentic-engineering", "guide", "vibe-coding", "ai-programming"]
category: "guide"
lang: "zh"
---

“订单满 100 元包邮，其他订单收 8 元。”把这句话交给编程助手，几秒就可能得到一段能运行的代码。可如果你的测试订单只有 80 元和 120 元，助手写成“大于 100 元”也能过关。

这里用一个小例子说明智能体工程和只看演示效果的区别：在助手动手前，人先定好允许改什么、用什么证据验收。旧稿提到的代码生成比例并不是验收标准。

## 给助手的任务单

- 只改运费函数，不改支付接口、测试或其他折扣规则。
- 输入是折扣后的非负整数金额，单位为分。负数报错，不替退款业务猜规则。
- 10000 分及以上免运费，其余收 800 分。当前练习不含偏远地区附加费。
- 交付时列出修改文件、运行过的用例和未验证的假设。

## 用四笔订单检验边界

把下面内容保存为 `shipping_test.py`，运行 `python3 shipping_test.py`。如果是正式评测，验收方应独立保管测试和预期结果，不让助手通过改答案来通过测试。

```python
import unittest

def shipping(cents):
    if cents < 0:
        raise ValueError('negative order')
    return 0 if cents >= 10000 else 800

class ShippingTest(unittest.TestCase):
    def test_threshold(self):
        for amount, fee in [(9999, 800), (10000, 0), (10001, 0)]:
            with self.subTest(amount=amount):
                self.assertEqual(shipping(amount), fee)

    def test_refund(self):
        with self.assertRaises(ValueError):
            shipping(-1)

unittest.main()
```

正常结果是两个测试方法通过，其中一个方法包含三笔订单。现在只把函数里的 `>=` 改成 `>` 再运行一次。恰好 10000 分的订单应失败，程序会多收 800 分；9999 与 10001 不受影响。这个反例证明测试能识别指定错误，并不证明所有运费政策都被覆盖。

## 把不确定的问题退回给业务方

如果需求改成“满 100 元包邮，优惠券另算”，先问一笔 105 元订单用了 10 元券后是否仍包邮。按优惠前金额算，运费为零；按优惠后金额算，运费为 8 元。两个实现都可能写得很漂亮，选择权却不在代码助手手里。

[Python unittest 文档](https://docs.python.org/3/library/unittest.html)说明了子测试和异常断言的作用。想用同一题比较不同助手，可接着做[工具对照练习](/zh/blog/agentic-engineering-tools-comparison/)。
