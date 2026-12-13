# Homepage wireframe and component architecture

This is a structural wireframe for the homepage review stage. Business content and rendered reference details are pending.

## Homepage wireframe

| Region | Desktop and laptop | Tablet and mobile |
| --- | --- | --- |
| Announcement and header | Compact announcement strip, business logo, navigation, search and cart | Compact announcement, menu, centered logo, search and cart. Navigation opens on demand |
| Promotional hero | Full-width campaign image with an accessible promotion link and dedicated controls when multiple slides are supplied | Separately cropped portrait art, campaign CTA and reachable controls |
| Featured categories | Short row of portrait collection tiles | Horizontally scrollable tiles with a visible next item |
| Best sellers | Four equal cards with image, name, variant, price, rating and quick add | Three columns at 768 px and two on mobile |
| Featured collections and combos | Image-led collection panels followed by combo product cards | Stacked collection panels and touch-scroll combo cards |
| Benefits and promotional banners | Service/brand information strip followed by image-led gifting or campaign content | Wrap benefits and stack campaign content |
| Testimonials and social | Approved customer reviews and an Instagram media strip | Swipeable review and social content with reachable links |
| Newsletter and footer | Labelled email form followed by business, navigation, policies and contact groups | Full-width form fields and compact footer groups |

## Components and data

- Server page composition loads published catalog and homepage content through a server-side Supabase repository. Return typed products, stable variant IDs, integer INR amounts in paise, inventory state, image dimensions and alt text, and optional aggregated reviews. Editorial content supplies announcements, categories, promotions, benefits, approved testimonials, social links and footer content.
- `ProductGrid` and `ProductCarousel` compose `ProductCard`. Each card uses `PriceDisplay`, `DiscountBadge`, and `RatingDisplay` as applicable. Variant selection and `AddToCartButton` form a small client component. `CategoryCard` and `PromotionalBanner` receive published content and destinations.
- `SearchBar` opens predictive search and calls a server query over published products. For homepage review, results can appear inside the search panel. The full search route follows approval.
- `CartDrawer` shares a cart provider with add buttons and uses `QuantitySelector` for edits. Key lines by variant ID. Persist the review cart locally and revalidate prices and stock server-side before a future order is created.
- Newsletter submission goes through a server action with input validation and duplicate handling. Keep Supabase privileged credentials server-side on Vercel.
- Future checkout uses server-side order and inventory validation, Razorpay order creation and signature/webhook verification, a distinct server-side COD path, and Shiprocket fulfillment after order acceptance. Define payment and fulfillment interfaces at that stage.

## Review gate

Check 1440, 1280, 768, 375 and 430 px for overflow, media crops, readable price and variant controls, keyboard navigation and focus return, reduced motion, search states, and empty and populated cart behavior. Present the homepage for approval before implementing shop, category, product, search, cart, checkout, order confirmation, authentication, account, order history, about, contact, FAQ, shipping, returns, privacy and terms pages.
