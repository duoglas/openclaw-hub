import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { readdirSync, readFileSync } from "node:fs";

// Article pages whose frontmatter sets `noindex: true` must stay out of the sitemap.
const noindexPaths = new Set();
for (const lang of ["en", "zh"]) {
  const dir = new URL(`./src/content/blog/${lang}/`, import.meta.url);
  for (const file of readdirSync(dir)) {
    if (!file.endsWith(".md")) continue;
    const head = readFileSync(new URL(file, dir), "utf8").split(/^---\s*$/m)[1] ?? "";
    if (/^noindex:\s*true\s*$/m.test(head)) noindexPaths.add(`/${lang}/blog/${file.slice(0, -3)}/`);
  }
}

export default defineConfig({
  site: "https://kuoo.uk",
  integrations: [sitemap({
    filter: (url) => {
      const path = new URL(url).pathname;
      if (path.startsWith("/en/blog/tag/") || path.startsWith("/zh/blog/tag/")) return false;
      let decoded = path;
      try { decoded = decodeURIComponent(path); } catch {}
      return !noindexPaths.has(path) && !noindexPaths.has(decoded);
    },
  })],
  markdown: {
    shikiConfig: { theme: "github-dark" },
    remarkPlugins: ["./scripts/remark-offline-source.mjs"],
  },
});
