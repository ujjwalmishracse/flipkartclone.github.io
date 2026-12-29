/* Flipkart Clone Interactive Features */
'use strict';

const state = {
    searchQuery: '',
    activeCategory: 'all',
    sortOrder: 'featured',
    cart: [],
    wishlist: []
};

const originalCardOrder = new Map();

function formatCurrency(amount) {
    const num = Number(amount) || 0;
    return '₹' + num.toLocaleString('en-IN');
}

function initApp() {
    document.querySelectorAll('.deals-section').forEach((section) => {
        const cards = Array.from(section.querySelectorAll('.product-card'));
        originalCardOrder.set(section.id, cards);
    });
    setupSearch();
    setupSearchControls();
    setupSearchSuggestions();
    setupCategoryStrip();
    setupFilterChips();
    setupSortSelect();
    setupDotsMenu();
    setupMenuActions();
    setupScrollHeader();
    loadCart();
    renderCart();
    setupAddToCartButtons();
    setupCartDrawer();
    setupCartFooterActions();
    setupWishlistButtons();
    setupQuickView();
    setupCarousels();
    setupBackToTop();
    setupImageFallbacks();
    updateFooterYear();
}

document.addEventListener('DOMContentLoaded', initApp);

function applyFilters() {
    const query = state.searchQuery.trim().toLowerCase();
    const activeCat = state.activeCategory;
    const statusEl = document.getElementById('searchStatus');
    const clearBtn = document.getElementById('clearSearchBtn');
    const emptyEl = document.getElementById('emptySearchState');
    let totalVisible = 0;

    document.querySelectorAll('.deals-section').forEach((section) => {
        const secCat = section.dataset.category || 'all';
        const secTitle = (section.querySelector('h2')?.textContent || '').toLowerCase();
        const catMatches = activeCat === 'all' || secCat === activeCat;
        let visibleInSection = 0;

        section.querySelectorAll('.product-card').forEach((card) => {
            const name = (card.dataset.name || card.querySelector('h3')?.textContent || '').toLowerCase();
            const textMatches = !query || name.includes(query) || secTitle.includes(query) || secCat.includes(query);
            const show = catMatches && textMatches;
            card.style.display = show ? '' : 'none';
            if (show) visibleInSection++;
        });

        section.style.display = visibleInSection > 0 ? '' : 'none';
        totalVisible += visibleInSection;
    });

    if (statusEl) {
        if (query || activeCat !== 'all') {
            statusEl.textContent = `Showing ${totalVisible} ${totalVisible === 1 ? 'product' : 'products'}`;
        } else {
            statusEl.textContent = '';
        }
    }

    if (clearBtn) {
        clearBtn.hidden = !query && activeCat === 'all';
    }

    if (emptyEl) {
        emptyEl.hidden = totalVisible > 0;
        const emptyQueryEl = document.getElementById('emptySearchQuery');
        if (emptyQueryEl) {
            emptyQueryEl.textContent = query || activeCat;
        }
    }
}

function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;

    searchInput.addEventListener('input', (event) => {
        state.searchQuery = event.target.value;
        applyFilters();
    });
}

function resetFilters() {
    state.searchQuery = '';
    state.activeCategory = 'all';
    const searchInput = document.getElementById('searchInput');
    if (searchInput) searchInput.value = '';
    syncFilterUI();
    applyFilters();
}

function setupSearchControls() {
    const form = document.getElementById('searchForm');
    const searchInput = document.getElementById('searchInput');
    const clearBtn = document.getElementById('clearSearchBtn');

    if (form) {
        form.addEventListener('submit', (event) => {
            event.preventDefault();
            if (searchInput) {
                state.searchQuery = searchInput.value;
            }
            applyFilters();
            const firstVisible = document.querySelector('.deals-section:not([style*="display: none"])');
            if (firstVisible) {
                firstVisible.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    }

    if (clearBtn) {
        clearBtn.addEventListener('click', resetFilters);
    }
    const resetEmptyBtn = document.getElementById('resetEmptySearchBtn');
    if (resetEmptyBtn) {
        resetEmptyBtn.addEventListener('click', resetFilters);
    }

    if (searchInput) {
        searchInput.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && searchInput.value) {
                state.searchQuery = '';
                searchInput.value = '';
                applyFilters();
            }
        });
    }
}

function renderSearchSuggestions(query) {
    const box = document.getElementById('searchSuggestions');
    const searchInput = document.getElementById('searchInput');
    if (!box || !searchInput) return;

    const trimmed = query.trim().toLowerCase();
    if (trimmed.length < 2) {
        box.hidden = true;
        box.innerHTML = '';
        return;
    }

    const matches = [];
    document.querySelectorAll('.product-card').forEach((card) => {
        const name = card.dataset.name || card.querySelector('h3')?.textContent || '';
        if (name.toLowerCase().includes(trimmed)) {
            matches.push({ name, price: Number(card.dataset.price) || 0 });
        }
    });

    if (matches.length === 0) {
        box.hidden = true;
        box.innerHTML = '';
        return;
    }

    box.innerHTML = '';
    matches.slice(0, 6).forEach((item) => {
        const option = document.createElement('div');
        option.className = 'search-suggestion-item';
        option.setAttribute('role', 'option');
        option.tabIndex = 0;

        const nameSpan = document.createElement('span');
        nameSpan.textContent = item.name;
        const priceSpan = document.createElement('span');
        priceSpan.className = 'search-suggestion-price';
        priceSpan.textContent = formatCurrency(item.price);

        option.appendChild(nameSpan);
        option.appendChild(priceSpan);

        const choose = () => {
            searchInput.value = item.name;
            state.searchQuery = item.name;
            box.hidden = true;
            applyFilters();
        };
        option.addEventListener('click', choose);
        option.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                choose();
            }
        });
        box.appendChild(option);
    });
    box.hidden = false;
}

function setupSearchSuggestions() {
    const searchInput = document.getElementById('searchInput');
    const box = document.getElementById('searchSuggestions');
    if (!searchInput || !box) return;

    searchInput.addEventListener('input', (e) => renderSearchSuggestions(e.target.value));
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-bar')) {
            box.hidden = true;
        }
    });
}

function syncFilterUI() {
    document.querySelectorAll('.filter-chip').forEach((chip) => {
        chip.classList.toggle('is-active', chip.dataset.filter === state.activeCategory);
    });
    document.querySelectorAll('.category-item').forEach((item) => {
        item.classList.toggle('is-active', item.dataset.category === state.activeCategory && state.activeCategory !== 'all');
    });
}

function setCategoryFilter(category) {
    state.activeCategory = category || 'all';
    syncFilterUI();
    applyFilters();
}

function setupCategoryStrip() {
    document.querySelectorAll('.category-item[data-category]').forEach((item) => {
        const activate = () => {
            setCategoryFilter(item.dataset.category);
            const toolbar = document.querySelector('.filter-toolbar');
            if (toolbar) {
                toolbar.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        };
        item.addEventListener('click', activate);
        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                activate();
            }
        });
    });
}

function setupFilterChips() {
    document.querySelectorAll('.filter-chip[data-filter]').forEach((chip) => {
        chip.addEventListener('click', () => {
            setCategoryFilter(chip.dataset.filter);
        });
    });
}

function applySort() {
    const order = state.sortOrder;
    document.querySelectorAll('.deals-section').forEach((section) => {
        const grid = section.querySelector('.products-grid');
        if (!grid) return;

        const baseOrder = originalCardOrder.get(section.id) || [];
        const sorted = [...baseOrder];

        if (order === 'price-asc') {
            sorted.sort((a, b) => (Number(a.dataset.price) || 0) - (Number(b.dataset.price) || 0));
        } else if (order === 'price-desc') {
            sorted.sort((a, b) => (Number(b.dataset.price) || 0) - (Number(a.dataset.price) || 0));
        }

        sorted.forEach((card) => grid.appendChild(card));
    });
}

function setupSortSelect() {
    const select = document.getElementById('sortSelect');
    if (!select) return;
    select.addEventListener('change', (e) => {
        state.sortOrder = e.target.value;
        applySort();
    });
}

function setupDotsMenu() {
    const btn = document.getElementById('dotsMenuBtn');
    const menu = document.getElementById('dotsDropdown');
    if (!btn || !menu) return;

    const closeMenu = () => {
        menu.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
    };

    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = menu.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', String(isOpen));
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.dots-menu-wrapper')) closeMenu();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMenu();
    });
}

function setupMenuActions() {
    const messages = {
        notifications: 'Notification preferences saved (demo mode).',
        support: '24x7 Customer Care is available at helpcentre on Flipkart.',
        advertise: 'Seller advertising options are available in the Seller Hub.',
        download: 'Flipkart app demo: use this site on mobile for a responsive view.'
    };
    document.querySelectorAll('.dropdown-item[data-action]').forEach((item) => {
        item.addEventListener('click', () => {
            const msg = messages[item.dataset.action] || 'Option selected.';
            if (typeof showToast === 'function') {
                showToast(msg);
            }
            const menu = document.getElementById('dotsDropdown');
            const btn = document.getElementById('dotsMenuBtn');
            if (menu) menu.classList.remove('is-open');
            if (btn) btn.setAttribute('aria-expanded', 'false');
        });
    });
}

function setupScrollHeader() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('is-scrolled', window.scrollY > 8);
    }, { passive: true });
}

function showToast(message) {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add('is-visible'));
    setTimeout(() => {
        toast.classList.remove('is-visible');
        setTimeout(() => toast.remove(), 220);
    }, 2600);
}

const CART_STORAGE_KEY = 'flipkart_clone_cart_v1';

function loadCart() {
    try {
        const raw = localStorage.getItem(CART_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        state.cart = Array.isArray(parsed) ? parsed : [];
    } catch {
        state.cart = [];
    }
}

function saveCart() {
    try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.cart));
    } catch {
        // Ignore storage quota or private browsing errors
    }
}

function addToCart(product) {
    const existing = state.cart.find((item) => item.id === product.id);
    if (existing) {
        existing.qty += 1;
    } else {
        state.cart.push({ ...product, qty: 1 });
    }
    saveCart();
    renderCart();
    showToast(`Added "${product.name}" to cart`);
}

function updateCartQty(id, delta) {
    const item = state.cart.find((entry) => entry.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        state.cart = state.cart.filter((entry) => entry.id !== id);
    }
    saveCart();
    renderCart();
}

function removeFromCart(id) {
    state.cart = state.cart.filter((entry) => entry.id !== id);
    saveCart();
    renderCart();
    showToast('Removed item from cart');
}

function extractProductFromCard(card) {
    const img = card.querySelector('img');
    const heading = card.querySelector('h3');
    return {
        id: card.dataset.id || (heading?.textContent || '').trim().toLowerCase().replace(/\s+/g, '-'),
        name: card.dataset.name || (heading?.textContent || 'Product').trim(),
        price: Number(card.dataset.price) || 0,
        image: img ? img.getAttribute('src') : ''
    };
}

function setupAddToCartButtons() {
    document.querySelectorAll('.product-card .add-to-cart-btn').forEach((btn) => {
        btn.addEventListener('click', (event) => {
            event.stopPropagation();
            const card = btn.closest('.product-card');
            if (!card) return;
            addToCart(extractProductFromCard(card));
        });
    });
}

function renderCart() {
    const badge = document.getElementById('cartBadge');
    const drawerCount = document.getElementById('cartDrawerCount');
    const itemsEl = document.getElementById('cartItemsContainer');
    const emptyEl = document.getElementById('cartEmptyState');
    const footerEl = document.getElementById('cartFooter');

    const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
    if (badge) badge.textContent = String(totalQty);
    if (drawerCount) drawerCount.textContent = String(totalQty);

    if (!itemsEl || !emptyEl || !footerEl) return;

    itemsEl.innerHTML = '';
    if (state.cart.length === 0) {
        emptyEl.hidden = false;
        footerEl.hidden = true;
        return;
    }

    emptyEl.hidden = true;
    footerEl.hidden = false;

    state.cart.forEach((item) => {
        const row = document.createElement('div');
        row.className = 'cart-item';

        const img = document.createElement('img');
        img.src = item.image;
        img.alt = item.name;

        const info = document.createElement('div');
        info.className = 'cart-item-info';

        const title = document.createElement('div');
        title.className = 'cart-item-title';
        title.textContent = item.name;

        const price = document.createElement('div');
        price.className = 'cart-item-price';
        price.textContent = formatCurrency(item.price * item.qty);

        const controls = document.createElement('div');
        controls.className = 'cart-item-controls';

        const minusBtn = document.createElement('button');
        minusBtn.type = 'button';
        minusBtn.className = 'qty-btn';
        minusBtn.setAttribute('aria-label', `Decrease quantity of ${item.name}`);
        minusBtn.textContent = '−';
        minusBtn.addEventListener('click', () => updateCartQty(item.id, -1));

        const qtySpan = document.createElement('span');
        qtySpan.className = 'cart-item-qty';
        qtySpan.textContent = String(item.qty);

        const plusBtn = document.createElement('button');
        plusBtn.type = 'button';
        plusBtn.className = 'qty-btn';
        plusBtn.setAttribute('aria-label', `Increase quantity of ${item.name}`);
        plusBtn.textContent = '+';
        plusBtn.addEventListener('click', () => updateCartQty(item.id, 1));

        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.className = 'remove-item-btn';
        removeBtn.textContent = 'Remove';
        removeBtn.addEventListener('click', () => removeFromCart(item.id));

        controls.appendChild(minusBtn);
        controls.appendChild(qtySpan);
        controls.appendChild(plusBtn);
        controls.appendChild(removeBtn);

        info.appendChild(title);
        info.appendChild(price);
        info.appendChild(controls);

        row.appendChild(img);
        row.appendChild(info);
        itemsEl.appendChild(row);
    });

    updateCartSummary();
}

function updateCartSummary() {
    const subtotalEl = document.getElementById('cartSubtotal');
    const deliveryEl = document.getElementById('cartDeliveryText');
    const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const deliveryFee = subtotal >= 499 || subtotal === 0 ? 0 : 40;

    if (deliveryEl) {
        deliveryEl.textContent = deliveryFee === 0 ? 'FREE' : formatCurrency(deliveryFee);
        deliveryEl.style.color = deliveryFee === 0 ? 'var(--color-success)' : 'var(--color-text)';
    }
    if (subtotalEl) {
        subtotalEl.textContent = formatCurrency(subtotal + deliveryFee);
    }
}

function openCartDrawer() {
    const drawer = document.getElementById('cartDrawer');
    const backdrop = document.getElementById('cartBackdrop');
    if (drawer) drawer.hidden = false;
    if (backdrop) backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
}

function closeCartDrawer() {
    const drawer = document.getElementById('cartDrawer');
    const backdrop = document.getElementById('cartBackdrop');
    if (drawer) drawer.hidden = true;
    if (backdrop) backdrop.hidden = true;
    document.body.style.overflow = '';
}

function setupCartDrawer() {
    const toggleBtn = document.getElementById('cartToggleBtn');
    const closeBtn = document.getElementById('cartCloseBtn');
    const backdrop = document.getElementById('cartBackdrop');
    const continueBtn = document.getElementById('continueShoppingBtn');

    if (toggleBtn) toggleBtn.addEventListener('click', openCartDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeCartDrawer);
    if (backdrop) backdrop.addEventListener('click', closeCartDrawer);
    if (continueBtn) continueBtn.addEventListener('click', closeCartDrawer);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeCartDrawer();
    });
}

function setupCartFooterActions() {
    const clearBtn = document.getElementById('clearCartBtn');
    const checkoutBtn = document.getElementById('checkoutBtn');

    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            if (state.cart.length === 0) return;
            state.cart = [];
            saveCart();
            renderCart();
            showToast('Cart cleared');
        });
    }

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
            const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
            showToast(`Demo checkout ready: ${totalQty} item(s), ${formatCurrency(subtotal)}.`);
        });
    }
}

const WISHLIST_STORAGE_KEY = 'flipkart_clone_wishlist_v1';

function loadWishlist() {
    try {
        const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        state.wishlist = Array.isArray(parsed) ? parsed : [];
    } catch {
        state.wishlist = [];
    }
}

function saveWishlist() {
    try {
        localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(state.wishlist));
    } catch {
        // Ignore storage errors
    }
}

function setupWishlistButtons() {
    loadWishlist();
    document.querySelectorAll('.product-card').forEach((card) => {
        if (card.querySelector('.wishlist-btn')) return;
        const product = extractProductFromCard(card);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'wishlist-btn';
        const isSaved = state.wishlist.includes(product.id);
        btn.classList.toggle('is-active', isSaved);
        btn.setAttribute('aria-label', isSaved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`);
        btn.setAttribute('aria-pressed', String(isSaved));
        btn.textContent = isSaved ? '♥' : '♡';

        btn.addEventListener('click', (event) => {
            event.stopPropagation();
            const idx = state.wishlist.indexOf(product.id);
            if (idx === -1) {
                state.wishlist.push(product.id);
                btn.classList.add('is-active');
                btn.textContent = '♥';
                btn.setAttribute('aria-pressed', 'true');
                btn.setAttribute('aria-label', `Remove ${product.name} from wishlist`);
                showToast(`Saved "${product.name}" to wishlist`);
            } else {
                state.wishlist.splice(idx, 1);
                btn.classList.remove('is-active');
                btn.textContent = '♡';
                btn.setAttribute('aria-pressed', 'false');
                btn.setAttribute('aria-label', `Add ${product.name} to wishlist`);
                showToast(`Removed "${product.name}" from wishlist`);
            }
            saveWishlist();
        });

        card.appendChild(btn);
    });
}

let currentQuickViewProduct = null;

function openQuickView(card) {
    const modal = document.getElementById('quickViewModal');
    const backdrop = document.getElementById('quickViewBackdrop');
    if (!modal || !backdrop) return;

    const product = extractProductFromCard(card);
    currentQuickViewProduct = product;
    const section = card.closest('.deals-section');
    const ratingText = card.querySelector('.rating')?.textContent || '4.3 ★ (Verified Deal)';
    const priceLabel = card.querySelector('.current-price')?.textContent?.trim() || formatCurrency(product.price);

    const imgEl = document.getElementById('quickViewImage');
    const catEl = document.getElementById('quickViewCategory');
    const titleEl = document.getElementById('quickViewTitle');
    const priceEl = document.getElementById('quickViewPrice');
    const ratingEl = document.getElementById('quickViewRating');

    if (imgEl) {
        imgEl.src = product.image;
        imgEl.alt = product.name;
    }
    if (catEl) catEl.textContent = section?.dataset.category || 'deal';
    if (titleEl) titleEl.textContent = product.name;
    if (priceEl) priceEl.textContent = priceLabel;
    if (ratingEl) ratingEl.textContent = ratingText;

    modal.hidden = false;
    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
}

function closeQuickView() {
    const modal = document.getElementById('quickViewModal');
    const backdrop = document.getElementById('quickViewBackdrop');
    if (modal) modal.hidden = true;
    if (backdrop) backdrop.hidden = true;
    document.body.style.overflow = '';
    currentQuickViewProduct = null;
}

function setupQuickView() {
    document.querySelectorAll('.product-card').forEach((card) => {
        card.addEventListener('click', (event) => {
            if (event.target.closest('button')) return;
            openQuickView(card);
        });
    });

    document.getElementById('quickViewCloseBtn')?.addEventListener('click', closeQuickView);
    document.getElementById('quickViewDoneBtn')?.addEventListener('click', closeQuickView);
    document.getElementById('quickViewBackdrop')?.addEventListener('click', closeQuickView);
    document.getElementById('quickViewAddBtn')?.addEventListener('click', () => {
        if (currentQuickViewProduct) {
            addToCart(currentQuickViewProduct);
            closeQuickView();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeQuickView();
    });
}

function setupCarousels() {
    document.querySelectorAll('.deals-section .products-grid').forEach((grid) => {
        if (grid.parentElement?.classList.contains('carousel-wrapper')) return;
        const wrapper = document.createElement('div');
        wrapper.className = 'carousel-wrapper';
        grid.parentNode.insertBefore(wrapper, grid);
        wrapper.appendChild(grid);

        const prevBtn = document.createElement('button');
        prevBtn.type = 'button';
        prevBtn.className = 'carousel-btn carousel-btn-prev';
        prevBtn.setAttribute('aria-label', 'Scroll products left');
        prevBtn.textContent = '‹';

        const nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'carousel-btn carousel-btn-next';
        nextBtn.setAttribute('aria-label', 'Scroll products right');
        nextBtn.textContent = '›';

        const updateButtons = () => {
            const maxScroll = grid.scrollWidth - grid.clientWidth;
            prevBtn.disabled = grid.scrollLeft <= 2;
            nextBtn.disabled = grid.scrollLeft >= maxScroll - 2;
            const showBtns = maxScroll > 8;
            prevBtn.style.display = showBtns ? '' : 'none';
            nextBtn.style.display = showBtns ? '' : 'none';
        };

        prevBtn.addEventListener('click', () => {
            grid.scrollBy({ left: -Math.max(260, grid.clientWidth * 0.75), behavior: 'smooth' });
        });
        nextBtn.addEventListener('click', () => {
            grid.scrollBy({ left: Math.max(260, grid.clientWidth * 0.75), behavior: 'smooth' });
        });

        grid.addEventListener('scroll', updateButtons, { passive: true });
        window.addEventListener('resize', updateButtons);
        wrapper.appendChild(prevBtn);
        wrapper.appendChild(nextBtn);
        requestAnimationFrame(updateButtons);
    });
}

function setupBackToTop() {
    const btn = document.getElementById('backToTopBtn');
    if (!btn) return;

    window.addEventListener('scroll', () => {
        btn.hidden = window.scrollY < 400;
    }, { passive: true });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

function setupImageFallbacks() {
    const fallbackSrc = 'flipkart-logo.png';
    document.querySelectorAll('img').forEach((img) => {
        img.addEventListener('error', () => {
            if (img.dataset.fallbackApplied) return;
            img.dataset.fallbackApplied = 'true';
            img.src = fallbackSrc;
        });
    });
}

function updateFooterYear() {
    const yearEl = document.getElementById('currentYear');
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }
}
