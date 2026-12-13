# API documentation

Homepage review contracts and planned integration boundaries.

| Interface | Contract |
| --- | --- |
| Homepage catalog read | Server-side query for published collections, products and homepage content |
| Predictive search | Accept a bounded query and return published matches with stable product and variant IDs, prices and media metadata |
| Newsletter submission | Validate and normalize email server-side. Return accessible success or validation feedback and handle duplicate submission |
| Review cart | Store variant IDs and quantities in the browser. Use server-side price and availability validation when order creation is implemented |

Payment, COD and shipping contracts follow homepage approval. Keep provider credentials in server-only environment variables.

## Homepage preview implementation

The homepage uses a local content fixture when Supabase environment variables are absent. Predictive search filters the catalog already rendered for homepage review. With Supabase configured, the server reads the published `home` row from `storefront_home` and the newsletter action inserts the normalized email into `newsletter_subscribers`. The migration under `supabase/migrations` defines the two tables and grants. The JSON shape follows `src/types/catalog.ts`.

## Published articles and crawl metadata

The article repository reads published records from `storefront_articles`. An article record has a slug, title, summary, SEO title and description, featured image with alternative text, publication timestamps and ordered sections. Sections accept headings, plain-text paragraphs and internal links.

Shop and collection pages accept `sort`, `stock` and `page`. Shop also accepts `collection`. The sitemap and robots endpoints are `/sitemap.xml` and `/robots.txt`. Invalid detail slugs and out-of-range pages return 404. Legacy collection-scoped product links redirect permanently to standalone product URLs.
