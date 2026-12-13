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

for (const { title, slug } of [
  { title: "Shahi Gulab Mukhwas", slug: "shahi-gulab-mukhwas" },
  { title: "Mumbaiya Mukhwas", slug: "mumbaiya-mukhwas" }
]) {
  test(`${title} has one listing and seven product images`, async ({ page, request }) => {
    await page.goto("/shop/");
    await expect(page.getByRole("heading", { name: title, exact: true })).toHaveCount(1);
    await page.getByRole("link", { name: title, exact: true }).click();
    await expect(page).toHaveURL(`/products/${slug}/`);
    await expect(page.getByRole("heading", { level: 1, name: title })).toBeVisible();
    const gallery = page.locator(".product-gallery img");
    await expect(gallery).toHaveCount(7);
    for (const image of await gallery.all()) {
      await expect(image).toHaveAttribute("alt", new RegExp(title));
      const src = await image.getAttribute("src");
      const response = await request.get(src!);
      expect(response.ok()).toBe(true);
    }
    await expect(page.locator(".product-description").getByRole("button", { name: /Add to bag/ })).toHaveCount(0);
  });
}

test("homepage displays the Mumbaiya banner with the existing heading", async ({ page }) => {
  for (const width of [375, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const banner = page.locator(".hero-image img");
    await expect(banner).toHaveAttribute("src", "/banners/mumbaiya-home-hero.webp");
    await expect.poll(() => banner.evaluate(img => (img as HTMLImageElement).naturalWidth)).toBe(2172);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("link", { name: "Shop mukhwas" })).toBeVisible();
  }
});
