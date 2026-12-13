import { createServer } from "node:http";
import { readFileSync } from "node:fs";

const content = JSON.parse(readFileSync(new URL("../src/services/preview-content.json", import.meta.url)));
content.footer.email = "test@example.invalid";
content.pages = { "shipping-policy": { sections: [{ heading: "Delivery", text: "Shipping policy test fixture." }] } };
const fennel = content.products.find(product => product.id === "fennel");
fennel.ingredients = ["Fennel"];
for (let i = 0; i < 7; i++) {
  content.products.push({
    ...fennel, id: `fixture-${i}`, category: "heritage", name: `Test product ${i}`,
    variants: [{ ...fennel.variants[0], id: `test-variant-${i}` }]
  });
}
const article = {
  slug: "editorial-test", title: "Editorial test article", summary: "Editorial test summary.",
  seo: { title: "Editorial metadata test", description: "Metadata for the editorial fixture." },
  image: { src: "http://127.0.0.1:3418/test-fixture-image.png", alt: "Editorial test image" },
  sections: [{ heading: "Test section", text: "Test text.", links: [{ label: "Browse shop", href: "/shop/" }] }],
  published_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-02T00:00:00Z"
};

createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  if (url.pathname === "/test-fixture-image.png") {
    const png = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aWZkAAAAASUVORK5CYII=", "base64");
    return res.writeHead(200, { "content-type": "image/png" }).end(png);
  }
  res.setHeader("content-type", "application/json");
  if (url.pathname.endsWith("/storefront_home")) return res.end(JSON.stringify({ content }));
  if (url.pathname.endsWith("/storefront_articles")) {
    const slug = url.searchParams.get("slug");
    return res.end(JSON.stringify(!slug || slug === "eq.editorial-test" ? [article] : []));
  }
  res.writeHead(404).end(JSON.stringify({ message: "Unknown fixture endpoint" }));
}).listen(3418, "127.0.0.1");
