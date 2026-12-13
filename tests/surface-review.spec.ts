import { expect, test } from "@playwright/test";

for (const width of [375, 768, 1440]) {
  test(`card surfaces at ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ["/", "/shop/", "/collections/heritage/", "/products/fennel/"]) {
      await page.goto(route);
      await expect(page.locator(".media").first()).toBeVisible();
      const edges = await page.locator(".media, .product, .collections article").evaluateAll(cards => cards.map(card => {
        const css = getComputedStyle(card);
        return [css.outlineStyle, css.outlineWidth, css.outlineOffset];
      }));
      expect(edges.length).toBeGreaterThan(0);
      expect(edges.every(edge => edge.join(" ") === "solid 1px -1px")).toBe(true);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    }

    await page.goto("/");
    const fills = await page.locator(".category-card .media").evaluateAll(cards => cards.map(card => getComputedStyle(card).backgroundColor));
    const pageFill = await page.locator("body").evaluate(body => getComputedStyle(body).backgroundColor);
    expect(fills).toHaveLength(4);
    expect(fills).not.toContain(pageFill);
    expect(new Set(fills).size).toBe(4);
  });
}
