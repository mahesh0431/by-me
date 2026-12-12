// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://maheshpalavalli.com",
  trailingSlash: "always",
  image: {
    layout: "constrained",
    breakpoints: [480, 800, 1080, 1440, 1920],
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "hover",
  },
  integrations: [
    sitemap({
      filter: (page) =>
        ![
          "https://maheshpalavalli.com/blog/archive/",
          "https://maheshpalavalli.com/blog/generate-ui-in-erp-kind-of-fixed-not-fixed/",
          "https://maheshpalavalli.com/blog/2026-03-25-agentic-ai-sap-inside-track-bengaluru/",
        ].includes(page),
    }),
  ],
  markdown: {
    shikiConfig: {
      themes: {
        light: "github-light",
        dark: "github-dark",
      },
      wrap: true,
    },
  },
});
