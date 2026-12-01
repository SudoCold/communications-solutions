import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";

const base = process.env.SITE_URL || "http://127.0.0.1:5173";
await mkdir("test-results", { recursive: true });
const browser = await chromium.launch({
  headless: true,
  ...(process.env.CHROME_PATH
    ? { executablePath: process.env.CHROME_PATH }
    : {}),
});
const context = await browser.newContext({
  viewport: { width: 1440, height: 1100 },
});
const page = await context.newPage();
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
const checks = [];
const check = (message) => {
  checks.push(message);
  console.log(`PASS ${message}`);
};
try {
  await page.goto(base);
  await page.getByRole("heading", { level: 1 }).waitFor();
  assert.equal(await page.locator(".answer-content").count(), 0);
  while (await page.getByRole("button", { name: /Show \d+ more/ }).count())
    await page.getByRole("button", { name: /Show \d+ more/ }).click();
  assert.equal(await page.locator(".study-card").count(), 65);
  assert.equal(await page.locator(".answer-content").count(), 0);
  check("All 65 review questions load with answers hidden.");

  await page.locator("#q-1 .reveal-button").focus();
  await page.keyboard.press("Space");
  await page.locator("#answer-q-1 .answer-text").waitFor();
  assert.match(
    await page.locator("#answer-q-1").innerText(),
    /nineteenth century/,
  );
  await page.keyboard.press("Enter");
  assert.equal(await page.locator(".answer-content").count(), 0);
  check("Keyboard Space reveals and Enter hides an answer.");

  await page.locator("#q-2 .reveal-button").click();
  assert.equal(await page.locator("#q-2 .system-figure").count(), 1);
  await page.locator("#q-2 .save-button").click();
  await page.locator("#q-2 .review-button").click();
  assert.match(
    await page.locator(".progress-caption").innerText(),
    /1 of 68 reviewed/,
  );
  await page.reload();
  assert.equal(await page.locator(".answer-content").count(), 0);
  assert.equal(
    await page.locator("#q-2 .save-button").getAttribute("aria-pressed"),
    "true",
  );
  assert.match(
    await page.locator(".progress-caption").innerText(),
    /1 of 68 reviewed/,
  );
  check("Bookmarks and reviewed marks persist; revealed answers do not.");

  await page
    .getByLabel("Search questions and problems")
    .fill("simultaneously over");
  assert.equal(await page.locator(".study-card").count(), 2);
  await page
    .getByLabel("Search questions and problems")
    .fill("no-such-study-item-xyz");
  await page.getByRole("heading", { name: "Nothing here just yet." }).waitFor();
  await page
    .getByRole("button", { name: "Clear filters", exact: true })
    .click();
  await page.getByLabel("Filter by topic").selectOption("Careers & standards");
  assert.match(await page.getByRole("status").innerText(), /11 questions/);
  check("Search, topic filters, and no-results recovery work.");

  await page.goto(`${base}/#q-27`);
  await page.locator("#q-27").waitFor();
  assert.equal(await page.locator("#q-27 .answer-content").count(), 0);
  await page.locator("#q-27 .reveal-button").click();
  assert.equal(await page.locator("#q-27 .solution-steps li").count(), 4);
  const q27 = await page.locator("#q-27 .answer-text").innerText();
  for (const value of ["124.3", "54.68", "1.364"])
    assert.ok(q27.includes(value));
  check(
    "Question 27 deep link stays hidden and reveals all wavelength conversions.",
  );

  await page.getByRole("button", { name: "Problems 3", exact: true }).click();
  await page
    .getByRole("heading", { name: "Work through the problems." })
    .waitFor();
  assert.equal(await page.locator(".study-card").count(), 3);
  assert.equal(await page.locator(".answer-content").count(), 0);
  for (let n = 1; n <= 3; n++)
    await page.locator(`#p-${n} .reveal-button`).click();
  assert.equal(await page.locator(".answer-content").count(), 3);
  const p1 = await page.locator("#p-1 .answer-text").innerText();
  for (const value of ["7.5 MHz", "60 MHz", "3.75 GHz"])
    assert.ok(p1.includes(value));
  await page.getByRole("button", { name: "Hide answers", exact: true }).click();
  assert.equal(await page.locator(".answer-content").count(), 0);
  check("All three problems reveal worked solutions and hide together.");

  await page.getByRole("button", { name: "Saved 1", exact: true }).click();
  await page
    .getByRole("heading", { name: "Keep the important ones close." })
    .waitFor();
  assert.equal(await page.locator(".study-card").count(), 1);
  await page.locator("#q-2 .save-button").click();
  await page
    .getByRole("heading", { name: "A place for the ones worth revisiting." })
    .waitFor();
  check("Saved collection updates when bookmarks are removed.");

  await page
    .getByRole("button", { name: "Reset reviewed progress", exact: true })
    .click();
  await page.getByRole("dialog").waitFor();
  await page.keyboard.press("Escape");
  assert.match(await page.locator(".progress-caption").innerText(), /1 of 68/);
  await page
    .getByRole("button", { name: "Reset reviewed progress", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Reset progress", exact: true })
    .click();
  assert.match(await page.locator(".progress-caption").innerText(), /0 of 68/);
  check("Reset dialog supports cancellation and confirmed reset.");

  await page.goto(base);
  await page
    .getByRole("button", { name: "About this companion", exact: true })
    .click();
  await page.getByRole("dialog").waitFor();
  await page.keyboard.press("Escape");
  assert.equal(await page.getByRole("dialog").count(), 0);
  check("Source dialog opens and dismisses with Escape.");

  const audits = [];
  for (const width of [320, 375, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: width === 375 ? 850 : 1100 });
    await page.goto(base);
    await page.getByRole("heading", { level: 1 }).waitFor();
    await page.evaluate(() => document.fonts.ready);
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
      `overflow at ${width}`,
    );
    await page.screenshot({
      path: `test-results/width-${width}.png`,
      fullPage: width === 375,
    });
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    audits.push({ width, violations: result.violations });
  }
  for (const width of [375, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const hash of ['q-2', 'q-27', 'problems']) {
      await page.goto(`${base}/#${hash}`);
      if (hash === 'problems') {
        await page.locator('#p-1 .reveal-button').click();
        await page.locator('#p-2 .reveal-button').click();
        await page.locator('#p-3 .reveal-button').click();
      } else {
        await page.locator(`#${hash} .reveal-button`).click();
      }
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), `expanded overflow at ${width}/${hash}`);
      const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
      audits.push({ width, scenario: hash, violations: result.violations });
      if (hash === 'problems') await page.screenshot({ path: `test-results/solutions-${width}.png`, fullPage: true });
    }
  }
  await page.goto(base);
  await writeFile(
    "test-results/accessibility.json",
    JSON.stringify(audits, null, 2),
  );
  const violations = audits.flatMap((a) =>
    a.violations.map((v) => ({
      width: a.width,
      id: v.id,
      impact: v.impact,
      nodes: v.nodes.map((n) => ({
        target: n.target,
        summary: n.failureSummary,
      })),
    })),
  );
  console.log(
    JSON.stringify(
      violations.map((v) => ({ ...v, nodes: v.nodes.slice(0, 3) })),
      null,
      2,
    ),
  );
  assert.equal(violations.length, 0, "Accessibility violations found.");
  check(
    "No overflow or axe WCAG violations at 320, 375, 768, 1024, and 1440 pixels.",
  );

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.locator("#q-1 .reveal-button").click();
  assert.match(await page.locator("#answer-q-1").innerText(), /nineteenth/);
  check("Reveal works with reduced motion.");

  const noStorage = await browser.newContext();
  await noStorage.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new Error("Storage blocked");
      },
    });
  });
  const fallbackPage = await noStorage.newPage();
  await fallbackPage.goto(base);
  await fallbackPage.locator("#q-1 .reveal-button").click();
  await fallbackPage.locator("#answer-q-1 .answer-text").waitFor();
  await fallbackPage.locator("#q-1 .review-button").click();
  assert.match(
    await fallbackPage.locator(".progress-caption").innerText(),
    /1 of 68/,
  );
  await noStorage.close();
  check("Study controls work when browser storage is blocked.");
  assert.deepEqual(errors, []);
  await writeFile(
    "test-results/checks.json",
    JSON.stringify({ base, checks, errors }, null, 2),
  );
} finally {
  await browser.close();
}
