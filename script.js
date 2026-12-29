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
}

document.addEventListener('DOMContentLoaded', initApp);
