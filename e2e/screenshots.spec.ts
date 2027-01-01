import { expect, test } from "@playwright/test";

import { PAGES } from "../lib/pages";

/** Every page, light and dark, on a computer and a phone, to look at after a visual change. */
for (const colorScheme of ["light", "dark"] as const) {
  for (const { href, name } of PAGES) {
    test(`${name}, ${colorScheme}`, async ({ page }, { project }) => {
      await page.emulateMedia({ colorScheme });
      await page.goto(href);
      await expect(page.getByRole("heading", { level: 1 }).first()).toBeVisible();
      await page.waitForLoadState("networkidle");
      await page.screenshot({
        path: `e2e/screenshots/${name}-${colorScheme}-${project.name}.png`,
        fullPage: true,
      });
    });
  }
}
