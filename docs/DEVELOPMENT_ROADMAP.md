# Development roadmap

1. Confirm the original PRD, business asset package, and outstanding rendered reference details.
2. Finalize design tokens and homepage wireframe using confirmed content.
3. Build the homepage and reusable components, then verify the five target widths, search, quick add and cart behavior.
4. Present the homepage and wait for design approval.
5. Implement the remaining storefront routes and server-side integration boundaries after approval.

## Run the homepage review

From the project root, run `npm ci` and `npm run dev`. With Supabase variables unset, the app serves the sample content from `src/services/preview-content.json`. Storefront photos can be placed under `public/products` and campaign art under `public/banners`, then referenced by root-relative paths in the content. For the configured storefront, publish a matching content object in the Supabase homepage row.

To run the production checks, use `npm run build`, `npx playwright install chromium` and `npm test` with Supabase variables unset. Set `MUKHWAS_REVIEW_DIR` to capture desktop and mobile review screenshots during the tests.

## Dedicated page release

Apply the article migration before deploying with Supabase configured. Set `SITE_URL` to the customer-facing origin, then populate approved catalog details, policy pages, contact information and articles. The sitemap excludes the sample catalog, unapproved policy pages and empty blog. Vercel Preview deployments are marked noindex. Filtered and sorted catalog URLs point to the clean listing and carry noindex. Clean pagination uses a self-canonical URL.
