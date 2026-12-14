import { expect, test } from "@playwright/test";

const entryPoints = [
  { path: "/", heading: "Prepare for all four sections of the TEAS 7" },
  { path: "/privacy", heading: "Privacy notice" },
  { path: "/terms", heading: "Terms of use" },
  { path: "/sign-in", heading: "Welcome to NuraPrep." },
  {
    path: "/practice",
    heading: /^Build a focused (Math|practice) session\.$/,
  },
  { path: "/review", heading: "Question review queue" },
] as const;

test("renders critical entry points without horizontal overflow", async ({
  page,
}) => {
  for (const entryPoint of entryPoints) {
    await page.goto(entryPoint.path);
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: entryPoint.heading,
        exact: true,
      }),
    ).toBeVisible();
    const dimensions = await page.evaluate(() => ({
      clientWidth: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
    }));
    expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth);
  }
});

test("keeps critical entry points within a 320 CSS-pixel viewport", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 720 });

  for (const entryPoint of entryPoints) {
    await page.goto(entryPoint.path);
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: entryPoint.heading,
        exact: true,
      }),
    ).toBeVisible();

    const dimensions = await page.evaluate(() => ({
      clientWidth: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
    }));
    expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth);
  }
});
