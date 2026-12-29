# Changelog

All notable changes to this Flipkart Clone project are documented here.
Dates reflect the actual Git commit timestamps recorded in the repository.

## Baseline History

### 2026-02-14 & 2026-02-17
- Initial repository creation (`README.md`).
- Added static storefront layout (`index.html`), styles (`style.css`), and product/category image assets.
- Hid horizontal scrollbar on `.products-grid`.

## Enhancements

### 2026-12-30
- **Accessibility & HTML Semantics**: Fixed logo and product image `alt` attributes, fixed typos (`Poduct`, `Toys`), standardized section headings to `h2`, added skip-to-content link, `<header>`/`<main>` landmarks, SEO metadata, favicon, `rel="noopener noreferrer"` on external links, and semantic `<address>` tags in the footer.
- **CSS Architecture & Cleanup**: Added `box-sizing: border-box`, `:root` custom properties, removed duplicate `.dots-link` rules and unnecessary `!important` overrides, fixed fixed-width image overflow, improved footer contrast, and standardized card flexbox alignment.
- **Product Data & Catalog Polish**: Added `data-category`, `data-id`, `data-price`, and `data-name` attributes to all 49 product cards, added full `title` tooltips on truncated names, and added `Add to Cart` buttons.
- **Interactive Search, Filtering & Sorting**: Added `script.js` with live search filtering, search suggestions dropdown, empty search state, category strip filtering, filter chips, price sorting, and accessible overflow menu dropdown.
- **Shopping Cart Drawer**: Added slide-over cart drawer with live badge count, quantity `−`/`+` controls, remove item action, free delivery threshold calculation, `Clear Cart`, demo checkout summary, `localStorage` persistence, and toast notifications.
- **Wishlist, Quick View & Carousels**: Added wishlist heart toggles persisted to `localStorage`, product Quick View modal dialog, left/right carousel scroll buttons, Back to Top button, hero banner promo strip, image error fallbacks, and dynamic footer year.
- **Responsive Design & Accessibility**: Added tablet (`1024px`), mobile (`768px`), and small-phone (`480px`) breakpoints plus `prefers-reduced-motion` support.
- **Documentation & Verification**: Added `.gitignore`, `CHANGELOG.md`, `CONTRIBUTING.md`, `docs/FEATURES.md`, `verify.ps1`, and expanded `README.md`.
