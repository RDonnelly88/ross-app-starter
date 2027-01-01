import { expect, test } from "@playwright/test";

import { PAGES } from "../lib/pages";
import { NAME } from "../lib/site";

test("has its name on it, and the menu goes to every page", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(NAME);
  for (const { href, name } of PAGES) {
    await page.getByRole("navigation").getByRole("link", { name, exact: true }).click();
    await expect(page).toHaveURL(href);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  }
});

test("asks the server for something, and says so if it can’t have it", async ({ page }) => {
  await page.route("**/api/spark", (r) => r.fulfill({ status: 503 }));
  await page.goto("/");
  await expect(page.getByText("Damp match.")).toBeVisible();
  await page.route("**/api/spark", (r) => r.fulfill({ json: { says: "Made it." } }));
  await page.getByRole("button", { name: "Try again" }).click();
  await expect(page.getByText("Made it.")).toBeVisible();
});

test("the theme stays as it’s left", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.getByRole("button", { name: "Switch to light mode" })).toBeVisible();
});

test("an address with nothing at it says so", async ({ page }) => {
  expect((await page.goto("/nowhere"))?.status()).toBe(404);
  await page.getByRole("link", { name: "Back to the start" }).click();
  await expect(page).toHaveURL("/");
});

test("nothing is wider than the screen", async ({ page }) => {
  // As narrow as a phone gets; the desktop run is the same pages at full width
  if (page.viewportSize()!.width < 600) await page.setViewportSize({ width: 320, height: 640 });
  for (const href of [...PAGES.map((p) => p.href), "/nowhere"]) {
    await page.goto(href);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
      href,
    ).toBeLessThanOrEqual(0);
  }
});

test("can be put on a phone’s home screen, and its links have a picture", async ({ request }) => {
  const manifest = await (await request.get("/manifest.webmanifest")).json();
  expect(manifest.name).toBe(NAME);
  const files = [...manifest.icons.map((i: { src: string }) => i.src), "/opengraph-image"];
  for (const file of files) {
    expect((await request.get(file)).headers()["content-type"], file).toBe("image/png");
  }
});
