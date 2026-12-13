# Database schema

Proposed for homepage review. Confirm fields against the business catalog before creating migrations.

| Entity | Purpose |
| --- | --- |
| Products | Stable ID, slug, title, description and publication status |
| Variants | Product ID, unique SKU, pack label, price and MRP in INR paise, stock status |
| Product media | Product ID, asset path, alt text, dimensions and display order |
| Collections | Slug, title, publication status and art direction |
| Collection products | Product membership and merchandising position |
| Homepage content | Published campaign, collection, benefits, approved review and social placements |
| Newsletter subscribers | Normalized email, subscription timestamp and consent source |

Expose published merchandising data through scoped reads. Restrict subscriber records to the server and use unique constraints for normalized subscriptions. Order and fulfillment tables follow homepage approval.

## Dedicated pages

The store reads products and collections from the existing published `storefront_home` JSON row. Add optional slugs, descriptions, SEO fields and image alt text there. Product photo arrays support multiple images. Keep IDs and variant IDs stable. The record ID is the legacy slug when the explicit slug is first added. For later slug changes, add the old path to the permanent redirects in `next.config.ts`.

The `storefront_articles` migration adds independent articles with SEO fields, image and alt text, structured sections and publication timestamps. Rows without a current publication date are inaccessible through the public connector. Add approved policy/contact copy under `content.pages` and the approved email under `content.footer.email`. No articles or policies are seeded by the application.
