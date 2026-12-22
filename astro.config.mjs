import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://kaiyuan02415.github.io",
  integrations: [sitemap()],
  // Old CV page address: send visitors to the PDF.
  redirects: { "/cv": "/Kaiyuan_Deng_CV.pdf" },
  compressHTML: false,
  build: {
    format: "directory",
  },
});
