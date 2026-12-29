---
title: "March 16 AI brief: a 70.48% Sheets benchmark is not a workbook acceptance test"
description: "Google reported a SpreadsheetBench result. Test a fictional returns sheet by changing quantities, changing a price and adding a row to uncover a fixed-range formula."
pubDate: 2026-03-16
noindex: true
tags: ["ai", "tech", "daily", "news"]
category: "news"
lang: "en"
---

A perfect first total can come from a constant pasted into a cell. Change one input and the difference between a calculated answer and a frozen value becomes visible.

[Google’s March 10 Sheets post](https://blog.google/products-and-platforms/products/workspace/gemini-google-sheets-state-of-the-art/) reported a 70.48% success rate for Gemini in Sheets on the full SpreadsheetBench dataset. That is a vendor-reported benchmark result. It is not the probability that your next workbook will pass, nor is it the fraction of cells expected to be correct.

## Test a returns sheet with three changes

Row one contains headings. In row two, sell three units at 20 each. In row three, record a return of one unit using quantity −1 at the same unit price. With quantity in column A and price in B, enter `=SUMPRODUCT(A2:A3,B2:B3)` outside the data area. The initial total is 40.

1. Change the sale quantity from three to four. Expect 60. If the total stays at 40, check for a constant.
2. Keeping that change, set the returned item’s price to 15. Expect 65. A formula that uses the first price for every row misses this change.
3. Add a fourth row with two units at 10 each. The business total should now be 85. The fixed ranges above omit the new row. Extend both ranges through row four or use a table designed to grow.

The last exercise deliberately exposes the formula’s boundary. Agree in advance whether the task covers only the original records or must include future additions. Score those requirements separately instead of changing the acceptance rule after seeing the result.
