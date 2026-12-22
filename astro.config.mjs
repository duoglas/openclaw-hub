import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://kuoo.uk",
  integrations: [sitemap({
    filter: (url) => {
      const path = new URL(url).pathname;
      return !path.startsWith("/en/blog/tag/") && !path.startsWith("/zh/blog/tag/");
    },
  })],
  markdown: {
    shikiConfig: { theme: "github-dark" },
    remarkPlugins: ["./scripts/remark-offline-source.mjs"],
  },
});
