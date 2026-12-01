// @ts-check
import { defineConfig } from "astro/config";

// SITE_BASE sets the base path, for example "/icode-web/" for a GitHub Pages
// project site. It defaults to "/" for a custom domain.
export default defineConfig({
  site: process.env.SITE_URL ?? "https://icode.net",
  base: process.env.SITE_BASE ?? "/",
  output: "static",
  trailingSlash: "ignore",
  // Styles are small, so inlining them removes a render-blocking request.
  // Built scripts live under /assets/. Browsers that cached the earlier
  // redirects of /_astro/ files to "file/" URLs fetch these fresh.
  build: { format: "directory", inlineStylesheets: "always", assets: "assets" },
});
