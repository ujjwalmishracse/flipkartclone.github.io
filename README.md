# Flipkart Clone

A responsive, zero-dependency **Flipkart Clone** storefront built with vanilla HTML, CSS, and JavaScript. Preserves the recognizable Flipkart shopping layout while adding interactive search, category filtering, sorting, a slide-over shopping cart, wishlist persistence, product quick view, and accessibility improvements.

## Features

- **Responsive Navigation & Search**: Sticky header with live product search, suggestions dropdown, keyboard shortcuts (`Enter` / `Escape`), and an accessible overflow menu.
- **Category Strip & Toolbar Filtering**: Filter all 49 products across Electronics, Fashion, Furniture, Appliances, Auto & More, and Home categories.
- **Price Sorting**: Switch between Featured order, Price: Low to High, and Price: High to Low.
- **Shopping Cart Drawer**: Slide-over cart with live item count badge, quantity controls, item removal, free delivery threshold (₹499+), clear cart, demo checkout summary, and `localStorage` persistence.
- **Wishlist**: Heart toggle on every product card saved locally in the browser.
- **Product Quick View Modal**: Click any product card to open a detailed preview modal with an Add to Cart action.
- **Horizontal Carousels**: Smooth-scrolling product rows with left/right arrow controls on desktop and touch scrolling on mobile.
- **Accessibility & UX**: Semantic landmarks, skip-to-content link, descriptive image `alt` text, `focus-visible` outlines, `prefers-reduced-motion` support, toast notifications, Back to Top button, and image fallbacks.

See [docs/FEATURES.md](docs/FEATURES.md) for full details.

## Project Structure

```text
flipkartclone.github.io/
├── index.html          # Semantic storefront markup, toolbar, cart drawer & modal
├── style.css           # Organized CSS with :root variables & responsive breakpoints
├── script.js           # Client-side search, filtering, cart, wishlist & UI controls
├── verify.ps1          # Lightweight asset & JS syntax verification script
├── docs/
│   └── FEATURES.md     # Guide to interactive storefront features
├── CHANGELOG.md        # Accurate history of baseline and improvements
├── CONTRIBUTING.md     # Local setup and contribution guidelines
└── *.png / *.jpeg / *.webp  # Product, banner, and category images
```

## Running Locally

No build tools or package installation required.

1. Clone this repository:
   ```bash
   git clone https://github.com/ujjwalmishracse/flipkartclone.github.io.git
   cd flipkartclone.github.io
   ```
2. Open `index.html` in your browser, or run a lightweight static server:
   ```bash
   python -m http.server 8080
   ```
   Then visit `http://localhost:8080`.

## Verification

Run the built-in PowerShell verification script to check required files, local image paths, and `script.js` syntax:

```powershell
powershell -ExecutionPolicy Bypass -File .\verify.ps1
```

## Tech Stack

- **HTML5** — semantic markup, ARIA roles, accessible forms & dialogs
- **CSS3** — custom properties, Flexbox/Grid layouts, responsive media queries
- **JavaScript (ES6+)** — vanilla DOM APIs and `localStorage` (no external dependencies)

## Disclaimer

This project is an educational front-end clone built for portfolio and learning purposes. No real payments, user authentication, or backend orders are processed.

## Author

**Ujjwal Mishra** — [GitHub](https://github.com/ujjwalmishracse)
