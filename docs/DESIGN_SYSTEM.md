# Mukhwas storefront design system

Status — draft based on Joyspoon’s public HTML and stylesheets. Measurements below distinguish the reference’s source declarations from proposed storefront values. Desktop and mobile screenshots are pending.

## Reference analysis

| Surface | Verified from source | Needs visual confirmation |
| --- | --- | --- |
| Visual identity | Sage base, earthy brown headings and controls, bold uppercase display type, and image-led merchandising. Individual sections can override theme colors. | Rendered section colors, artwork crops and visual rhythm |
| Header and announcement | Multiple announcement messages, grouped collection navigation, account access, predictive search with category suggestions, and a cart entry point | Sticky behavior, mobile menu layout and announcement timing |
| Hero and promotional banners | Linked, autoplaying homepage slides with progress controls, dedicated mobile and desktop images, and a second banner with a sweep transition | Artwork composition, contrast and transition behavior |
| Featured categories | Image-led collection tiles with centered labels | Visible tile count and touch scrolling |
| Product cards | Primary photography, linked product title, sale price, struck comparison price, percentage discount, review counts and inline quick add. Custom CSS sets a white mobile card surface. | Card alignment and spacing at each viewport, secondary-image behavior |
| Cart | Drawer markup includes empty state, shopping CTA, delivery and service cues, and an offer area. Theme config declares a cart message mode. | Actual quick-add feedback, populated drawer, focus and dismissal |
| Product detail | Gallery and thumbnails, title, price and tax note, pack-size selection, quantity, add to cart, ingredients, usage, product information and customer reviews | Gallery positioning and mobile purchase controls |
| Reviews, gifting and combos | Homepage has distinct review, combo and gifting sections. Gift cards use the same sale/stock and quick-add patterns. | Reviews carousel and mobile card presentation |
| Footer | Brand information, contact details, policies and quick links | Column structure and mobile behavior |

Sources — [Joyspoon homepage](https://joyspoon.in/), [product detail](https://joyspoon.in/products/almond-delight), [premium collection](https://joyspoon.in/collections/premium-mukhwas), [gift collection](https://joyspoon.in/collections/gift-hampers), [theme stylesheet](https://joyspoon.in/cdn/shop/t/29/assets/theme.css?v=158147407843818126051795434377), [custom stylesheet](https://joyspoon.in/cdn/shop/t/29/assets/custom.css?v=182242517963357728121793372454).

## Verified theme tokens

| Role | Source value |
| --- | --- |
| Primary brown, headings and both button backgrounds | `#69522E` |
| Body text | `#282828` |
| Page background | `#D9E0D2` |
| Secondary background | `#F5F5F5` |
| Button text | `#E3E6DB` |
| Borders, stronger borders | `#BEC4B9`, `#92968E` |
| Product card background in mobile override | `#FFFFFF` |
| Rating, sale, sold out | `#A48156`, `#DE2A2A`, `#6F719B` |
| Success, success surface | `#2E9E7B`, `#B7D3C1` |

Display type is Epilogue at weight 800 in uppercase. Instrument Sans is the 15 px body face with weights 400 and 600. Use one H1, then H2 for storefront sections and H3 for cards or subsection titles.

| Viewport | H1 | H2 | H3 | H4 | H5 | H6 |
| --- | --- | --- | --- | --- | --- | --- |
| Below 741 px | 32 | 28 | 26 | 22 | 18 | 16 |
| 741–1199 px | 48 | 36 | 30 | 22 | 18 | 16 |
| 1200 px and above | 50 | 44 | 32 | 26 | 22 | 16 |

Theme buttons use square corners and a 48 px height on mobile, 52 px from 741 px, with 40/44 px compact variants. Blocks and swatches also default to square corners. Source container maximum is 1600 px with 24 px mobile and 40 px wider gutters. Vertical spacing is 28/40/48 px across the three bands. Grid gap is 24 px at root. Hero artwork is 4:1 desktop and 5:7 mobile. The observed category assets are 11:14. Most observed primary product images are square.

## Proposed application rules

- Primary actions use solid brown with pale text. Secondary actions use a brown outline and a visible focus ring. Keep quick add visible on touch and use a 44 px minimum target for icon controls.
- Use 4/8/12/16/24/32/40/48 px spacing. Use square surfaces and thin dividers. Keep cards flat and reserve a subtle shadow for overlaid panels.
- Use a four-column grid at 1280 and 1440 px, three columns at 768 px, and two at 375 and 430 px. At gutters of 40/40/24 px and gaps of 24/24/12 px, cards measure 322, 282, 213, 158 and 185 px respectively, rounded to the nearest pixel. Card height follows content. Align purchase actions in each row.
- Use 1:1 product media with art direction that keeps pack labels readable. Use supplied 4:1 and 5:7 campaign artwork where the crop works, or commission dedicated crops from the supplied originals.
- Use short opacity and color transitions for interactive states and a brief slide transition for the cart drawer. Provide visible keyboard focus, support Escape, restore focus on dismissal, and respect reduced-motion preferences. If a hero rotates automatically, provide pause controls.
- Keep sale amount, labelled MRP and percentage legible as text. Use a high-contrast foreground wherever the reference accent lacks contrast, and pair stock or validation colors with text.

## Parv colour palette

The storefront uses Parv Red `#E8172B` for primary shopping actions and the bag count, and Leaf Green `#08783E` for secondary accents, navigation and service sections. Lime Green `#A4CF24` is reserved for small highlights. Warm Cream `#FFF8EF` is the main surface, Soft Peach `#FCE9E5` is used for promotional and footer surfaces, and Charcoal `#29251F` is the body text colour. Primary red buttons use white text for contrast. The original transparent Parv logo appears within the existing wordmark links.
