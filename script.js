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
