---
title: "Agentic engineering for beginners: catch a one-cent shipping error before accepting a patch"
description: "Turn a short shipping request into an acceptance contract, run four Python examples and introduce a known defect to check that the tests can detect it."
pubDate: 2026-02-11
tags: ["agentic-engineering", "guide", "vibe-coding", "ai-programming"]
category: "guide"
lang: "en"
---

“Free shipping on orders of 100 or more. Otherwise charge 8.” An assistant can produce runnable code almost immediately. Test only orders worth 80 and 120 and even a strict greater-than comparison will pass.

The useful distinction between a quick demonstration and an engineered handoff is who sets the limits and decides what counts as evidence. A percentage of machine-written code cannot answer either question.

## Hand the assistant a bounded task

- Change only the shipping function. Leave payment integration, tests and discount rules alone.
- Accept nonnegative integer cents after discounts. Reject negative amounts rather than inventing a refund rule.
- Charge zero at or above 10,000 cents and 800 cents otherwise. Regional surcharges are outside this exercise.
- Report changed files, executed tests and assumptions that remain unverified.

## Check four orders

Save the example as `shipping_test.py` and run `python3 shipping_test.py`. In a real evaluation, keep the expected answers under independent review so the assistant cannot make a failure disappear by editing the test.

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

Two test methods should pass. One contains three order amounts. Change only `>=` in the function to `>` and rerun. The order at exactly 10,000 cents should fail: the defect adds 800 cents. The adjacent values still pass. This shows sensitivity to one specific bug, not coverage of every shipping policy.

## Return an ambiguous decision to the owner

Suppose a new requirement says coupons are handled separately. Does a 105 order with a 10 coupon qualify? The answer is yes before the discount and no afterward. That changes the shipping fee from zero to eight. A coding assistant cannot resolve the commercial decision by writing a cleaner implementation.

See [Python’s unittest reference](https://docs.python.org/3/library/unittest.html) for subtests and exception assertions. To compare assistants on this task, use the [tool comparison exercise](/en/blog/agentic-engineering-tools-comparison/).
