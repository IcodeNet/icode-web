// @ts-check
import { defineConfig } from "astro/config";

// SITE_BASE sets the base path, for example "/icode-web/" for a GitHub Pages
// project site. It defaults to "/" for a custom domain.
export default defineConfig({
  site: process.env.SITE_URL ?? "https://icodenet.github.io",
  base: process.env.SITE_BASE ?? "/",
  output: "static",
  trailingSlash: "ignore",
  // Styles are small, so inlining them removes a render-blocking request.
  build: { format: "directory", inlineStylesheets: "always" },
});
