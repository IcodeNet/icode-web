// Website change W4 (HQ website plan, 22 Dec 2026): the contact form says
// where an enquiry came from, and /contact/ and /contact/thanks/ promise a
// reply time (2 working days, set by Byron on 23 Dec 2026).
//
// The hidden field "enquiry_source" and the email subject are filled from the
// ?from= tag and a same-site document.referrer only, cleaned to a path and a
// short tag of letters, digits and hyphens. Every request to Web3Forms is
// intercepted, so no real message is sent.
import { test, expect } from "@playwright/test";

const API = "https://api.web3forms.com/**";
const REPLY = "We reply within 2 working days.";
const CALL = "Prefer a call? Say so and suggest two times.";

const source = (page) => page.locator('form[data-contact-form] input[name="enquiry_source"]');
const subject = (page) => page.locator('form[data-contact-form] input[name="subject"]');

// Pages we stand in for with page.route link to the contact page, so the
// browser sets document.referrer the way a real visit would.
const linkPage = (href) => ({ contentType: "text/html", body: `<!doctype html><title>t</title><a id="go" href="${href}">go</a>` });

test.beforeEach(async ({ page }) => {
  await page.route(API, (route) => route.abort());
});

for (const width of [360, 1280]) {
  test.describe(`reply time at ${width}px`, () => {
    test.use({ viewport: { width, height: 800 }, reducedMotion: "reduce" });
    for (const path of ["/contact/", "/contact/thanks/"]) {
      test(`${path} shows the reply time and the call offer without sideways scrolling`, async ({ page }) => {
        await page.goto(path);
        const promise = page.locator("main [data-reply-promise]");
        await expect(promise).toBeVisible();
        await expect(promise).toHaveText(`${REPLY} ${CALL}`);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
      });
    }
  });
}

test.describe("enquiry source", () => {
  test.use({ viewport: { width: 360, height: 800 }, reducedMotion: "reduce" });

  test("is blank, with the usual subject, when there is no tag and no referrer", async ({ page }) => {
    await page.goto("/contact/");
    await expect(source(page)).toHaveCount(1);
    await expect(source(page)).toHaveAttribute("type", "hidden");
    await expect(source(page)).toHaveValue("");
    await expect(subject(page)).toHaveValue("New enquiry from icode.net");
  });

  test("carries the ?from= tag alone", async ({ page }) => {
    await page.goto("/contact/?from=eunomia-pilot");
    await expect(source(page)).toHaveValue("link tag eunomia-pilot");
    await expect(subject(page)).toHaveValue("Enquiry from icode.net (eunomia-pilot)");
  });

  test("carries the same-site page and its tag when the visitor clicks a call to action", async ({ page }) => {
    await page.goto("/ai-assurance/");
    await page.locator("main").getByRole("link", { name: "Ask about an audit" }).first().click();
    await expect(page).toHaveURL(/\/contact\/\?from=ai-assurance$/);
    await expect(source(page)).toHaveValue("page /ai-assurance/, link tag ai-assurance");
    await expect(subject(page)).toHaveValue("Enquiry from /ai-assurance/ (ai-assurance)");
  });

  test("carries the same-site page alone, without its query", async ({ page }) => {
    await page.goto("/about/?x=1");
    await page.locator("footer").getByRole("link", { name: "Contact", exact: true }).click();
    await expect(page).toHaveURL(/\/contact\/$/);
    await expect(source(page)).toHaveValue("page /about/");
    await expect(subject(page)).toHaveValue("Enquiry from /about/");
  });

  test("never sends another site's address", async ({ page, baseURL }) => {
    // Plain http, so the browser does send a referrer (the other site's origin).
    await page.route("http://elsewhere.example/**", (route) => route.fulfill(linkPage(`${baseURL}/contact/?from=newsletter`)));
    await page.goto("http://elsewhere.example/some/page/");
    await page.locator("#go").click();
    await expect(page).toHaveURL(/\/contact\/\?from=newsletter$/);
    expect(await page.evaluate(() => document.referrer)).toMatch(/^http:\/\/elsewhere\.example\//);
    await expect(source(page)).toHaveValue("link tag newsletter");
    await expect(subject(page)).toHaveValue("Enquiry from icode.net (newsletter)");
    expect(await source(page).inputValue()).not.toContain("elsewhere");
  });

  test("drops a same-site path with odd characters", async ({ page, baseURL }) => {
    await page.route((u) => u.pathname.startsWith("/odd"), (route) => route.fulfill(linkPage(`${baseURL}/contact/`)));
    await page.goto(`${baseURL}/odd%20path/<b>/`);
    await page.locator("#go").click();
    await expect(page).toHaveURL(/\/contact\/$/);
    expect(await page.evaluate(() => document.referrer)).toContain("/odd%20path/");
    await expect(source(page)).toHaveValue("");
    await expect(subject(page)).toHaveValue("New enquiry from icode.net");
  });

  test("lower-cases a clean tag and drops anything else", async ({ page }) => {
    await page.goto("/contact/?from=Home");
    await expect(source(page)).toHaveValue("link tag home");
    for (const bad of ["%3Cscript%3E", "a%20b", "a_b", "x".repeat(41), "a%0Ab", "%E2%9C%93", ""]) {
      await page.goto(`/contact/?from=${bad}`);
      await expect(source(page), `from=${bad}`).toHaveValue("");
      await expect(subject(page), `from=${bad}`).toHaveValue("New enquiry from icode.net");
    }
  });

  test("goes to Web3Forms in the message and the subject", async ({ page }) => {
    await page.goto("/ai-assurance/");
    await page.locator("main").getByRole("link", { name: "Ask about an audit" }).first().click();
    await expect(source(page)).toHaveValue(/ai-assurance/);
    let body;
    await page.unroute(API);
    await page.route(API, (route) => {
      body = route.request().postDataJSON();
      return route.fulfill({ status: 200, contentType: "application/json", body: '{"success":true}' });
    });
    await page.getByLabel("Name", { exact: true }).fill("Test Person");
    await page.getByLabel("Email", { exact: true }).fill("test@example.com");
    await page.getByLabel("Message", { exact: true }).fill("Hello from the test suite.");
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByRole("status")).toContainText("Thank you");
    expect(body).toMatchObject({
      subject: "Enquiry from /ai-assurance/ (ai-assurance)",
      enquiry_source: "page /ai-assurance/, link tag ai-assurance",
    });
  });
});

test.describe("calls to action carry a tag", () => {
  const CASES = [
    ["/", "main", "Talk to us about your project", "home"],
    ["/services/", "main", "Talk to us about your project", "services"],
    ["/services/ai-software-factory/", "main", "Talk to us about your project", "ai-software-factory"],
    ["/ai-assurance/", "main", "Ask about an audit", "ai-assurance"],
    ["/training/", "main", "Ask about training", "training"],
    ["/about/", ".closing", "Talk to us about your project", "about"],
    ["/work/", ".closing", "Talk to us about your project", "work"],
  ];
  for (const [path, scope, name, tag] of CASES) {
    test(`${path} links the contact page with ?from=${tag}`, async ({ page }) => {
      await page.goto(path);
      await expect(page.locator(scope).getByRole("link", { name }).first()).toHaveAttribute("href", new RegExp(`/contact/\\?from=${tag}$`));
    });
  }
});
