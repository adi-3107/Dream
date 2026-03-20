/**
 * app.js
 * Handles the UI logic, Product Rendering, and Shopping Cart functionality.
 * Uses localStorage for state management so the cart persists across reloads.
 */

// --- 1. Mock Product Data ---
const products = [
    { id: 1, title: 'Muted Blush Classic', price: 45.00, image: 'assets/hair_tie_blush.png' },
    { id: 2, title: 'Sage Green Twist', price: 50.00, image: 'assets/hair_tie_sage.png' },
    { id: 3, title: 'Terracotta Warmth', price: 55.00, image: 'assets/hair_tie_terracotta.png' },
    { id: 4, title: 'Rose Quartz Twist', price: 65.00, image: 'assets/hair_tie_blush.png' }
];

// --- 2. State Management ---
// Initialize 'cart' array from localStorage or an empty array if nothing is saved.
let cart = JSON.parse(localStorage.getItem('dreamy_cart')) || [];

// --- 3. DOM Elements Setup ---
const productGrid = document.getElementById('productGrid');
const cartToggle = document.getElementById('cartToggle');
const closeCart = document.getElementById('closeCart');
const cartSidebar = document.getElementById('cartSidebar');
const modalOverlay = document.getElementById('modalOverlay');
const cartItemsContainer = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const toast = document.getElementById('toast');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

// --- 4. Core Functions ---

/**
 * Renders the mock products into the #productGrid element.
 * Creates 'Add to Cart' buttons bound to the specific product ID.
 */
function renderProducts() {
    if (!productGrid) return; // Only run on pages that have the product grid
    productGrid.innerHTML = ''; // Clear fallback content
    products.forEach((product, index) => {
        const delay = index * 0.1; // Staggered animation effect
        const card = document.createElement('div');
        card.className = `product-card fade-in`;
        card.style.transitionDelay = `${delay}s`;
        card.innerHTML = `
            <div class="product-img">
                <img src="${product.image}" alt="${product.title}">
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.title}</h3>
                <p class="product-price">₹${product.price.toFixed(2)}</p>
                <button class="btn btn-outline w-100" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

/**
 * Adds an item to the shopping cart array.
 * If the item already exists in the cart, it increments its quantity.
 * If not, it pushes a new object with quantity: 1 to the cart array.
 * @param {number} productId - The unique ID of the product
 */
window.addToCart = function(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Check if item is already in the cart array
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1; // Increment existing quantity
    } else {
        // Add new object combining product data and an initial quantity
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartUI();
    showToast();
};

/**
 * Updates the quantity of a specific cart item incrementing or decrementing.
 * Removes the item if the quantity drops to 0 or below.
 * @param {number} productId 
 * @param {number} delta - Usually 1 (increase) or -1 (decrease)
 */
window.updateQuantity = function(productId, delta) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += delta;

    // Remove the product object entirely if quantity becomes 0 or less
    if (item.quantity <= 0) {
        cart = cart.filter(i => i.id !== productId);
    }

    saveCart();
    updateCartUI();
};

/**
 * Removes an item from the cart array completely, regardless of quantity.
 * @param {number} productId 
 */
window.removeFromCart = function(productId) {
    // Filter out the object matching the ID
    cart = cart.filter(i => i.id !== productId);
    saveCart();
    updateCartUI();
};

/**
 * Persists the current cart array shape to localStorage.
 */
function saveCart() {
    localStorage.setItem('dreamy_cart', JSON.stringify(cart));
}

/**
 * Computes Totals and updates the sidebar UI (badges, items, subtotal).
 */
function updateCartUI() {
    // 1. Calculate Total Items for the Navbar Badge
    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
    cartCount.textContent = totalItems;

    // 2. Render cart items map returning HTML blocks
    cartItemsContainer.innerHTML = ''; // clear current items
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align:center; color:#999; margin-top: 2rem;">Your cart is empty.</p>';
        cartTotal.textContent = '₹0.00';
        return;
    }

    let subtotal = 0;

    cart.forEach(item => {
        subtotal += item.price * item.quantity;
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <div class="cart-item-img">
                <img src="${item.image}" alt="${item.title}">
            </div>
            <div class="cart-item-info">
                <h4 class="cart-item-title">${item.title}</h4>
                <p class="cart-item-price">₹${item.price.toFixed(2)}</p>
                <div class="cart-item-actions">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            </div>
        `;
        cartItemsContainer.appendChild(div);
    });

    // 3. Update Text Content of the Subtotal
    cartTotal.textContent = `₹${subtotal.toFixed(2)}`;
}

/**
 * Displays a brief Toast Notification.
 */
function showToast() {
    toast.classList.add('show');
    // Hide toast after 2.5 seconds
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}

// --- 5. Event Listeners ---

// Toggle Cart Sidebar OPEN
cartToggle.addEventListener('click', () => {
    cartSidebar.classList.add('open');
    modalOverlay.classList.add('show'); // Darken background
});

// Toggle Cart Sidebar CLOSE
closeCart.addEventListener('click', () => {
    cartSidebar.classList.remove('open');
    modalOverlay.classList.remove('show');
});

// Assuming overlay closes modals
modalOverlay.addEventListener('click', () => {
    cartSidebar.classList.remove('open');
    // It will also be used to close Auth Modal safely in auth.js
});

// Checkout Button Click Action
checkoutBtn.addEventListener('click', () => {
    if (cart.length > 0) {
        alert("Proceeding to checkout with " + cart.length + " unique items.");
    } else {
        alert("Your cart is empty!");
    }
});

// Mobile Menu Toggle
hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
});

// Close Mobile Menu on link click
mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
    });
});

// --- Observer for Animations ---
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Function to trigger observer on loaded elements
function initAnimations() {
    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// --- 6. Initialization on Load ---
renderProducts();
updateCartUI();
initAnimations();
