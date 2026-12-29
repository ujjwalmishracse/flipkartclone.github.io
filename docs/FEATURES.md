# Interactive Features Guide

This document summarizes the client-side features implemented in `script.js` without external libraries.

## Search & Suggestions
- Type into the top search bar to filter product cards live by name, section title, or category.
- After 2+ characters, a suggestions dropdown shows up to 6 matching products with formatted prices.
- Pressing `Enter` scrolls to the first matching section; pressing `Escape` clears the active search.
- When zero items match, an empty state view offers a one-click reset button.

## Category Filtering & Sorting
- Click or activate via keyboard (`Enter` / `Space`) any item in the top category strip or toolbar chips.
- Sort visible cards within each section by **Featured** (original HTML order), **Price: Low to High**, or **Price: High to Low**.

## Shopping Cart Drawer
- Click **Add to Cart** on any product card (or inside the Quick View modal) to add an item.
- Cart state persists across page reloads via `localStorage` (`flipkart_clone_cart_v1`).
- Open the slide-over drawer from the navbar Cart button to adjust quantities, remove items, view free-delivery status (free at ₹499+), clear the cart, or trigger a demo checkout summary.
- Close the drawer via the `×` button, backdrop click, **Continue Shopping**, or `Escape`.

## Wishlist
- Click the heart icon on any product card to save or remove it from your wishlist.
- Saved IDs persist via `localStorage` (`flipkart_clone_wishlist_v1`).

## Quick View Modal
- Click any product card image or title to inspect a larger preview, category badge, price, rating, and quick **Add to Cart** button.

## Carousel Controls & Utilities
- Desktop product rows include left/right scroll buttons that automatically disable at the edges.
- A floating **Back to Top** button appears after scrolling past 400px.
- Toast notifications announce cart, wishlist, and menu interactions via an `aria-live="polite"` region.
- Broken images gracefully fall back to `flipkart-logo.png`.
