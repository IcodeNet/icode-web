// The contact form. Every request to Web3Forms is intercepted with
// page.route, so CI never sends a real message.
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const API = "https://api.web3forms.com/**";

test.beforeEach(async ({ page }) => {
  // Safety net: any request to Web3Forms that a test does not mock fails.
  await page.route(API, (route) => route.abort());
});

const fill = async (page) => {
  await page.getByLabel("Name", { exact: true }).fill("Test Person");
  await page.getByLabel("Email", { exact: true }).fill("test@example.com");
  await page.getByLabel(/Company/).fill("Example Ltd");
  await page.getByLabel("Message", { exact: true }).fill("Hello from the test suite.");
};

for (const width of [360, 1280]) {
  test.describe(`contact at ${width}px`, () => {
    test.use({ viewport: { width, height: 800 }, reducedMotion: "reduce" });

    test("has no serious axe violations, before and after an error", async ({ page }) => {
      await page.goto("/contact/");
      const check = async () => {
        const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
        return results.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => v.id);
      };
      expect(await check()).toEqual([]);
      await page.unroute(API);
      await page.route(API, (route) => route.fulfill({ status: 500, contentType: "application/json", body: '{"success":false}' }));
      await fill(page);
      await page.getByRole("button", { name: "Send message" }).click();
      await expect(page.getByRole("status")).toContainText("We couldn't send your message");
      expect(await check()).toEqual([]);
    });
  });
}

test.describe("contact form", () => {
  test.use({ viewport: { width: 360, height: 800 }, reducedMotion: "reduce" });

  test("posts to Web3Forms with the hidden fields, and redirects to the thanks page", async ({ page }) => {
    await page.goto("/contact/");
    const form = page.locator("form[data-contact-form]");
    await expect(form).toHaveAttribute("action", "https://api.web3forms.com/submit");
    await expect(form).toHaveAttribute("method", "post");
    await expect(form.locator('input[name="access_key"]')).toHaveValue(/^[0-9a-f-]{36}$/);
    await expect(form.locator('input[name="subject"]')).toHaveValue("New enquiry from icode.net");
    await expect(form.locator('input[name="from_name"]')).toHaveValue("iCode.net website");
    await expect(form.locator('input[name="redirect"]')).toHaveValue(/\/contact\/thanks\/$/);
  });

  test("the honeypot is hidden from people and assistive tech", async ({ page }) => {
    await page.goto("/contact/");
    const bot = page.locator('input[name="botcheck"]');
    await expect(bot).toHaveCount(1);
    await expect(bot).toBeHidden();
    await expect(bot).toHaveAttribute("aria-hidden", "true");
    await expect(bot).toHaveAttribute("tabindex", "-1");
    await expect(page.getByRole("checkbox")).toHaveCount(0);
  });

  test("name, email and message are required; company is optional", async ({ page }) => {
    await page.goto("/contact/");
    for (const label of ["Name", "Email", "Message"]) await expect(page.getByLabel(label, { exact: true })).toHaveAttribute("required", "");
    await expect(page.getByLabel(/Company/)).not.toHaveAttribute("required", /.*/);
    let sent = false;
    await page.unroute(API);
    await page.route(API, (route) => {
      sent = true;
      return route.abort();
    });
    await page.getByRole("button", { name: "Send message" }).click();
    expect(await page.getByLabel("Name", { exact: true }).evaluate((el) => el.validity.valueMissing)).toBe(true);
    expect(sent, "an empty form is not sent").toBe(false);
  });

  test("success: sends JSON, disables the button while sending, then confirms and clears", async ({ page }) => {
    await page.goto("/contact/");
    let body;
    let release;
    const held = new Promise((r) => (release = r));
    await page.unroute(API);
    await page.route(API, async (route) => {
      body = route.request().postDataJSON();
      await held;
      await route.fulfill({ status: 200, contentType: "application/json", body: '{"success":true,"message":"Email sent"}' });
    });
    await fill(page);
    const button = page.getByRole("button", { name: /Send message|Sending/ });
    await button.click();
    await expect(button).toBeDisabled();
    release();
    await expect(page.getByRole("status")).toContainText("Thank you");
    await expect(button).toBeEnabled();
    await expect(page.getByLabel("Message", { exact: true })).toHaveValue("");
    expect(body).toMatchObject({
      name: "Test Person",
      email: "test@example.com",
      company: "Example Ltd",
      message: "Hello from the test suite.",
      subject: "New enquiry from icode.net",
      from_name: "iCode.net website",
    });
    expect(body.botcheck).toBeUndefined();
    expect(page.url()).toMatch(/\/contact\/$/);
  });

  test("error: explains what to do and keeps the visitor's text", async ({ page }) => {
    await page.goto("/contact/");
    await page.unroute(API);
    await page.route(API, (route) => route.fulfill({ status: 400, contentType: "application/json", body: '{"success":false,"message":"Invalid"}' }));
    await fill(page);
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByRole("status")).toHaveText("We couldn't send your message. Please email byron@icode.net.");
    await expect(page.getByLabel("Message", { exact: true })).toHaveValue("Hello from the test suite.");
    await expect(page.getByRole("button", { name: "Send message" })).toBeEnabled();
  });

  test("error: a network failure shows the same message", async ({ page }) => {
    await page.goto("/contact/");
    await fill(page);
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByRole("status")).toHaveText("We couldn't send your message. Please email byron@icode.net.");
  });

  test("the thanks page exists and is kept out of search", async ({ page }) => {
    await page.goto("/contact/thanks/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Thank you");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
  });
});

test("without JavaScript, the form posts to Web3Forms and lands on the thanks page", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 360, height: 800 } });
  const page = await context.newPage();
  let posted;
  await page.route(API, (route) => {
    posted = route.request().postData();
    // Stand in for Web3Forms: send the visitor to our own thanks page.
    return route.fulfill({ status: 303, headers: { location: `${baseURL}/contact/thanks/` } });
  });
  await page.goto("/contact/");
  await fill(page);
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page).toHaveURL(/\/contact\/thanks\/$/);
  expect(posted).toContain("access_key=");
  expect(posted).toContain("redirect=");
  await context.close();
});
