// Lighthouse CI: mobile Lighthouse runs on six pages of the built site.
// The assertions sit at 0.9 so a noisy run on a shared CI machine does not
// fail the build; scores on a quiet machine are recorded in each PR.
module.exports = {
  ci: {
    collect: {
      staticDistDir: "./dist",
      url: ["/", "/services/agents-and-mcp/", "/work/", "/contact/", "/open-source/", "/work/automations/"],
      numberOfRuns: 1,
      settings: { chromeFlags: "--headless=new --no-sandbox" },
    },
    assert: {
      assertions: {
        "categories:performance": ["error", { minScore: 0.9 }],
        "categories:accessibility": ["error", { minScore: 0.9 }],
        "categories:best-practices": ["error", { minScore: 0.9 }],
        "categories:seo": ["error", { minScore: 0.9 }],
      },
    },
    upload: { target: "filesystem", outputDir: "./lighthouse-report" },
  },
};
