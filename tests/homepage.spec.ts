import { expect, test } from "@playwright/test";

for (const width of [1440, 1280, 768, 375, 430]) {
  test(`homepage, search and cart at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    if (process.env.MUKHWAS_REVIEW_DIR && [1440, 375].includes(width)) {
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: `${process.env.MUKHWAS_REVIEW_DIR}/homepage-${width}.png` });
    }
    const flow = await page.evaluate(() => ({
      fits: document.documentElement.scrollWidth === window.innerWidth,
      overflow: Array.from(document.querySelectorAll("body *")).filter(el => {
        const rect = el.getBoundingClientRect();
        return rect.right > window.innerWidth + 1 && getComputedStyle(el).position !== "absolute" && !el.closest(".hero, .product-rail");
      }).map(el => el.className),
      cards: getComputedStyle(document.querySelector(".product-grid")!).gridTemplateColumns.split(" ").length
    }));
    expect(flow).toEqual({ fits: true, overflow: [], cards: width >= 1200 ? 4 : width >= 741 ? 3 : 2 });

    if (width < 1000) {
      await page.getByRole("button", { name: "Open menu" }).click();
      await expect(page.getByRole("navigation", { name: "Mobile menu" })).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
    }

    await page.getByRole("button", { name: "Search products" }).click();
    const search = page.getByRole("searchbox");
    await expect(search).toBeFocused();
    await search.fill("nonexistent");
    await expect(page.getByRole("status").filter({ hasText: "0 matches" })).toBeVisible();
    await search.fill("fennel");
    await page.getByRole("dialog").getByRole("link", { name: "Roasted Fennel" }).click();
    await expect(page).toHaveURL(/\/products\/fennel\/$/);
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await page.getByRole("link", { name: "Parv home" }).click();

    const fennel = page.locator("#product-fennel");
    await fennel.getByRole("combobox").selectOption("fennel-200");
    await expect(fennel.getByText("₹269")).toBeVisible();
    await fennel.getByRole("button", { name: "Add to bag" }).click();
    const bag = page.getByRole("dialog");
    await expect(bag.getByText("200 g")).toBeVisible();
    await bag.getByRole("button", { name: /Increase Roasted Fennel/ }).click();
    await expect(bag.getByText("₹538").first()).toBeVisible();
    await page.reload();
    await page.getByRole("button", { name: "Open bag, 2 items" }).click();
    await bag.getByRole("button", { name: /remove roasted fennel/i }).click();
    await expect(bag.getByText("Your bag is empty.")).toBeVisible();
    await page.keyboard.press("Escape");

    await page.getByRole("textbox", { name: "Email address" }).fill("preview@example.com");
    await page.getByRole("button", { name: "Subscribe" }).click();
    await expect(page.getByText("Newsletter signup is disabled in this preview.")).toBeVisible();
    expect(errors).toEqual([]);
  });
}
