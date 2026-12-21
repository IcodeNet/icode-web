// Lighthouse CI: mobile Lighthouse runs on key pages of the built site.
// Each page is measured three times: a single run on a shared CI machine is
// noisy (Home ranged 0.62-0.91 on identical code), and three runs let the
// 0.9 bar judge the page rather than the machine.
module.exports = {
  ci: {
    collect: {
      staticDistDir: "./dist",
      url: ["/", "/services/agents-and-mcp/", "/services/rag-and-knowledge-systems/", "/explore/", "/work/", "/contact/", "/open-source/", "/work/automations/", "/ai-assurance/", "/ai-assurance/sample-report/"],
      numberOfRuns: 3,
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
