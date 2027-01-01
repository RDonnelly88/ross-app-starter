import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { PAGES } from "../lib/pages";

/** Every page, light and dark, against the accessibility rules a machine can check. */
for (const colorScheme of ["light", "dark"] as const) {
  test.describe(colorScheme, () => {
    test.use({ colorScheme });
    for (const path of [...PAGES.map((p) => p.href), "/nowhere"]) {
      test(`${path} has nothing for a screen reader or a keyboard to trip on`, async ({ page }) => {
        await page.goto(path);
        await expect(page.getByRole("heading", { level: 1 }).first()).toBeVisible();
        await page.waitForLoadState("networkidle");
        // Words still fading in are too faint to read, and that's not what this is checking
        await expect
          .poll(() =>
            page.evaluate(
              () =>
                document
                  .getAnimations()
                  .filter((a) => a.effect?.getComputedTiming().iterations !== Infinity).length,
            ),
          )
          .toBe(0);
        const { violations } = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
          .analyze();
        const found = violations.flatMap((v) =>
          v.nodes.map((n) => `${v.id}: ${v.help} ${n.target.join(" ")}`),
        );
        expect(found).toEqual([]);
      });
    }
  });
}
