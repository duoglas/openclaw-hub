---
title: "Cloudflare Pages 发布后搜不到网页：从生产网址查到子站点地图"
description: "区分预览成功、正式页面可访问、站点地图已处理与网页已收录。用本地 XML 示例识别索引和网址列表，找出下一步该查哪一层。"
pubDate: 2026-02-10
noindex: true
tags: ["openclaw", "cloudflare", "search-console", "seo", "guide"]
category: "guide"
lang: "zh"
---

同事发来预览链接，文章标题已经更新。正式域名却还是旧标题。此时先不要向搜索引擎重复提交站点地图：它处理不了尚未出现在正式地址上的内容。

## 从读者实际打开的地址开始

[Cloudflare 的预览部署说明](https://developers.cloudflare.com/pages/configuration/preview-deployments/)明确区分预览与生产。记录生产域名、预期路径和一段新版本独有的文字。打开正式网址，检查跳转终点和正文。仅有 200 状态码还不够，站点可能把不存在的路径统一返回首页。

如果正文正确，再查源代码里的 `canonical` 是否指到预期网址，并查看页面的 robots 指令及响应头 `X-Robots-Tag`。如果页面明确要求不收录，应该先找出是哪一层设置的，而不是靠重新提交覆盖它。

## 索引里的一个地址可能代表很多页

下面两个字符串是本地样例。把索引中的 `loc` 数量当作文章数量，会把两篇文章误报为一篇。

```python
from xml.etree import ElementTree as ET
index = '<sitemapindex><sitemap><loc>part.xml</loc></sitemap></sitemapindex>'
part = '<urlset><url><loc>https://example.org/a/</loc></url><url><loc>https://example.org/b/</loc></url></urlset>'
for text in (index, part):
    root = ET.fromstring(text)
    print(root.tag.split('}')[-1], len(root.findall('./*/{*}loc')))
```

输出是 `sitemapindex 1` 和 `urlset 2`。前者数文件，后者数网址。真实文件可能带 XML 命名空间，所以查找 `loc` 时使用通配符。这里只解析自写样例，不下载外部文件。

## Search Console 的三个问题

- 提交是否被接收？看提交记录，不凭按钮变灰判断。
- 地图是否被读取？点进索引，看子地图的上次读取时间、状态和发现数量。
- 指定页面是否已收录？在网址检查中看对应的规范网址和上次抓取时间。

[Google 的站点地图指南](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)说明提交只是提示。子地图处理成功也没有承诺收录每一页。若报告时间早于改版，保留旧数据作为基线，等新抓取记录出现再判断。
