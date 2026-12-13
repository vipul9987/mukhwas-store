import { expect, test } from "@playwright/test";

const liveFixture = Boolean(process.env.MUKHWAS_PUBLISHED_TEST);
const origin = "https://mukhwas-store.vercel.app";
const routes = ["/", "/shop/", "/collections/seeds/", "/products/fennel/", "/about-us/", "/contact-us/",
  "/blog/", "/shipping-policy/", "/return-refund-policy/", "/privacy-policy/", "/terms-and-conditions/"];

test("dedicated routes have distinct titles, canonical URLs and one H1", async ({ page, request }) => {
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  for (const route of routes) {
    const response = await page.goto(route);
    expect(response?.status(), route).toBe(200);
    const title = await page.title();
    expect(titles.has(title), title).toBe(false);
    titles.add(title);
    const description = await page.locator('meta[name="description"]').getAttribute("content");
    expect(description).toBeTruthy();
    expect(descriptions.has(description ?? ""), description ?? "").toBe(false);
    descriptions.add(description!);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", origin + route);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", origin + route);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    expect(await page.locator("img").evaluateAll(images => images.every(image => {
      const img = image as HTMLImageElement;
      return img.hasAttribute("alt") && (!img.complete || img.naturalWidth > 0);
    }))).toBe(true);
  }
  for (const route of ["/products/no-such-product/", "/collections/no-such-collection/", "/blog/no-such-article/", "/shop/?page=10000", "/no-such-page/"]) {
    expect((await request.get(route)).status(), route).toBe(404);
  }
  const redirect = await request.get("/collections/seeds/products/fennel/", { maxRedirects: 0 });
  expect(redirect.status()).toBe(308);
  expect(redirect.headers().location).toBe("/products/fennel/");
  const slashRedirect = await request.get("/shop", { maxRedirects: 0 });
  expect(slashRedirect.status()).toBe(308);
  expect(slashRedirect.headers().location).toBe("/shop/");
});

test("filters and sorting work and stay outside indexing", async ({ page }) => {
  await page.goto("/shop/");
  await page.getByLabel("Collection", { exact: true }).selectOption("seeds");
  await page.getByLabel("Sort by").selectOption("price-desc");
  await page.getByRole("button", { name: "Apply" }).click();
  await expect(page.getByRole("heading", { name: "2 products" })).toBeVisible();
  await expect(page.locator(".product h3").first()).toHaveText("Toasted Seed Blend");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", origin + "/shop/");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  await page.getByRole("link", { name: "Reset" }).click();
  await expect(page).toHaveURL(/\/shop\/$/);
});

for (const width of [375, 768, 1440]) {
  test(`collection to product and shared bag at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ["/collections/seeds/", "/products/fennel/", "/blog/", "/contact-us/"]) {
      await page.goto(route);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    }
    await page.goto("/");
    await page.getByRole("link", { name: "Roasted Seeds", exact: true }).click();
    await expect(page).toHaveURL(/\/collections\/seeds\/$/);
    await page.getByRole("link", { name: "Roasted Fennel", exact: true }).click();
    await expect(page).toHaveURL(/\/products\/fennel\/$/);
    await page.getByRole("radio", { name: "200 g" }).check();
    await page.getByRole("button", { name: "Increase Roasted Fennel quantity" }).click();
    await page.locator(".product-purchase").getByRole("button", { name: "Add to bag" }).click();
    await expect(page.getByRole("dialog").getByText("₹538").first()).toBeVisible();
    await page.keyboard.press("Escape");
    await page.getByRole("navigation", { name: "Breadcrumb" }).getByRole("link", { name: "Shop" }).click();
    await expect(page.getByRole("button", { name: "Open bag, 2 items" })).toBeVisible();
  });
}

test("robots and sitemap advertise canonical published pages only", async ({ page, request }) => {
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain(origin + "/sitemap.xml");
  const xml = await (await request.get("/sitemap.xml")).text();
  expect(xml).toContain("<urlset");
  if (!liveFixture) {
    expect(xml).not.toContain("<loc>");
    await page.goto("/blog/");
    await expect(page.getByText("No articles have been published yet.")).toBeVisible();
    return;
  }

  expect(xml).toContain(origin + "/blog/editorial-test/");
  expect(xml).not.toContain(origin + "/privacy-policy/");
  for (const [, url] of xml.matchAll(/<loc>(.*?)<\/loc>/g)) {
    const pathname = new URL(url).pathname;
    const response = await page.goto(pathname);
    expect(response?.status(), pathname).toBe(200);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", url);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "index, follow");
  }

  await page.goto("/products/fennel/");
  const schema = await page.locator('script[type="application/ld+json"]').evaluateAll(elements => elements.map(element => JSON.parse(element.textContent!)));
  expect(schema.find(item => item["@type"] === "Product")?.offers[1].price).toBe("269.00");
  expect(schema.some(item => item["@type"] === "BreadcrumbList")).toBe(true);
  expect(schema.some(item => item["@type"] === "Organization")).toBe(true);

  await page.goto("/blog/");
  await page.getByRole("link", { name: "Editorial test article" }).click();
  await expect(page.getByRole("heading", { name: "Editorial test article", level: 1 })).toBeVisible();
  await expect(page.locator('meta[property="og:type"]')).toHaveAttribute("content", "article");
  const articleSchema = await page.locator('script[type="application/ld+json"]').evaluateAll(elements => elements.map(element => JSON.parse(element.textContent!)));
  expect(articleSchema.some(item => item["@type"] === "BlogPosting")).toBe(true);
  await expect(page.getByAltText("Editorial test image")).toBeVisible();
  await expect.poll(() => page.getByAltText("Editorial test image").evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  await page.getByRole("link", { name: "Browse shop" }).click();
  await expect(page).toHaveURL(/\/shop\/$/);

  await page.goto("/shop/?page=2");
  await expect(page.getByRole("navigation", { name: "Product pages" })).toContainText("Page 2 of 2");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", origin + "/shop/?page=2");
});
