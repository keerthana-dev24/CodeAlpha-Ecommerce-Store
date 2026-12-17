// ===================================
// SHOP EASE 2.0 - PRODUCT DATABASE
// ===================================

const products = [

    // ELECTRONICS - 10 PRODUCTS

    {id:1, name:"Wireless Headphones", category:"Electronics", price:999, image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"},
    {id:2, name:"Smart Watch", category:"Electronics", price:1499, image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"},
    {id:3, name:"Bluetooth Speaker", category:"Electronics", price:799, image:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500"},
    {id:4, name:"Digital Camera", category:"Electronics", price:4599, image:"https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"},
    {id:5, name:"Gaming Mouse", category:"Electronics", price:699, image:"https://images.unsplash.com/photo-1527814050087-3793815479db?w=500"},
    {id:6, name:"Mechanical Keyboard", category:"Electronics", price:1899, image:"https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500"},
    {id:7, name:"Power Bank", category:"Electronics", price:1199, image:"https://images.unsplash.com/photo-1609592806596-b43bada0f8f5?w=500"},
    {id:8, name:"Tablet", category:"Electronics", price:4999, image:"https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500"},
    {id:9, name:"Wireless Earbuds", category:"Electronics", price:1299, image:"https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=500"},
    {id:10, name:"Portable Monitor", category:"Electronics", price:3999, image:"https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500"},

    // FASHION - 10 PRODUCTS

    {id:11, name:"Casual T-Shirt", category:"Fashion", price:499, image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"},
    {id:12, name:"Denim Jacket", category:"Fashion", price:1599, image:"https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=500"},
    {id:13, name:"Running Shoes", category:"Fashion", price:1999, image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"},
    {id:14, name:"Hoodie", category:"Fashion", price:1299, image:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500"},
    {id:15, name:"Casual Shirt", category:"Fashion", price:899, image:"https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500"},
    {id:16, name:"Summer Dress", category:"Fashion", price:1499, image:"https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=500"},
    {id:17, name:"Jeans", category:"Fashion", price:1199, image:"https://images.unsplash.com/photo-1542272604-787c3835535d?w=500"},
    {id:18, name:"Sneakers", category:"Fashion", price:1799, image:"https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=500"},
    {id:19, name:"Winter Coat", category:"Fashion", price:2499, image:"https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=500"},
    {id:20, name:"Formal Trousers", category:"Fashion", price:999, image:"https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500"},

    // ACCESSORIES - 10 PRODUCTS

    {id:21, name:"Leather Wallet", category:"Accessories", price:399, image:"https://images.unsplash.com/photo-1627123424574-724758594e93?w=500"},
    {id:22, name:"Classic Wrist Watch", category:"Accessories", price:899, image:"https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500"},
    {id:23, name:"Travel Backpack", category:"Accessories", price:1299, image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"},
    {id:24, name:"Sunglasses", category:"Accessories", price:599, image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"},
    {id:25, name:"Leather Handbag", category:"Accessories", price:1899, image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"},
    {id:26, name:"Baseball Cap", category:"Accessories", price:299, image:"https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=500"},
    {id:27, name:"Silver Necklace", category:"Accessories", price:799, image:"https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500"},
    {id:28, name:"Leather Belt", category:"Accessories", price:499, image:"https://images.unsplash.com/photo-1624222247344-550fb8e3b9f7?w=500"},
    {id:29, name:"Travel Duffel Bag", category:"Accessories", price:1599, image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"},
    {id:30, name:"Fashion Earrings", category:"Accessories", price:349, image:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500"}
];


// ===================================
// ELEMENTS
// ===================================

const container = document.getElementById("products-container");
const search = document.getElementById("search");
const category = document.getElementById("category");
const minPrice = document.getElementById("min-price");
const maxPrice = document.getElementById("max-price");
const sort = document.getElementById("sort");

let cart = [];


// ===================================
// FORMAT PRICE
// ===================================

function formatPrice(price) {
    return "₹" + price.toLocaleString("en-IN");
}


// ===================================
// DISPLAY PRODUCTS
// ===================================

function displayProducts(items) {

    container.innerHTML = "";

    document.getElementById("empty-message").hidden =
        items.length !== 0;

    document.getElementById("result-text").textContent =
        `Showing ${items.length} of ${products.length} products`;

    items.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <img
                src="${product.image}"
                alt="${product.name}"
                loading="lazy"
            >

            <div class="product-info">

                <small>${product.category}</small>

                <h3>${product.name}</h3>

                <p class="price">${formatPrice(product.price)}</p>

                <button class="add-btn">
                    Add to Cart +
                </button>

            </div>
        `;

        card.querySelector(".add-btn").addEventListener("click", () => {
            addToCart(product.id);
        });

        container.appendChild(card);
    });
}


// ===================================
// FILTER PRODUCTS
// ===================================

function filterProducts() {

    const searchValue = search.value.toLowerCase().trim();

    const selectedCategory = category.value;

    const min = minPrice.value === ""
        ? 0
        : Number(minPrice.value);

    const max = maxPrice.value === ""
        ? Infinity
        : Number(maxPrice.value);

    let filtered = products.filter(product => {

        const matchesName =
            product.name.toLowerCase().includes(searchValue);

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        const matchesMin = product.price >= min;

        const matchesMax = product.price <= max;

        return matchesName &&
            matchesCategory &&
            matchesMin &&
            matchesMax;
    });

    // SORTING

    if (sort.value === "low") {
        filtered.sort((a, b) => a.price - b.price);
    }

    if (sort.value === "high") {
        filtered.sort((a, b) => b.price - a.price);
    }

    if (sort.value === "name") {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    displayProducts(filtered);

    updateAnalytics(filtered);
}


// ===================================
// PRICE ANALYSIS DASHBOARD
// ===================================

function updateAnalytics(items) {

    if (items.length === 0) {

        document.getElementById("lowest-price").textContent = "—";
        document.getElementById("highest-price").textContent = "—";
        document.getElementById("average-price").textContent = "—";

        document.getElementById("lowest-name").textContent = "No products";
        document.getElementById("highest-name").textContent = "No products";

        document.getElementById("product-count").textContent = "0";

        return;
    }

    const prices = items.map(product => product.price);

    const lowest = Math.min(...prices);

    const highest = Math.max(...prices);

    const average =
        prices.reduce((sum, price) => sum + price, 0) / prices.length;

    const cheapestProduct = items.find(p => p.price === lowest);

    const expensiveProduct = items.find(p => p.price === highest);

    document.getElementById("lowest-price").textContent =
        formatPrice(lowest);

    document.getElementById("highest-price").textContent =
        formatPrice(highest);

    document.getElementById("average-price").textContent =
        formatPrice(Math.round(average));

    document.getElementById("product-count").textContent =
        items.length;

    document.getElementById("lowest-name").textContent =
        cheapestProduct.name;

    document.getElementById("highest-name").textContent =
        expensiveProduct.name;
}


// ===================================
// CART FUNCTIONS
// ===================================

function addToCart(id) {

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ id: id, quantity: 1 });
    }

    renderCart();

    const product = products.find(p => p.id === id);

    showToast(product.name + " added to cart!");
}


function changeQuantity(id, amount) {

    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(item => item.id !== id);
    }

    renderCart();
}


function removeFromCart(id) {

    cart = cart.filter(item => item.id !== id);

    renderCart();
}


// ===================================
// DISPLAY CART AND TOTAL PRICE
// ===================================

function renderCart() {

    const cartContainer = document.getElementById("cart-items");

    cartContainer.innerHTML = "";

    let totalItems = 0;

    let subtotal = 0;

    cart.forEach(item => {

        const product = products.find(p => p.id === item.id);

        const itemTotal = product.price * item.quantity;

        totalItems += item.quantity;

        subtotal += itemTotal;

        const row = document.createElement("div");

        row.className = "cart-row";

        row.innerHTML = `
            <div>
                <h4>${product.name}</h4>
                <small>${formatPrice(product.price)} each</small>
            </div>

            <div class="quantity-controls">
                <button class="decrease">−</button>
                <span>${item.quantity}</span>
                <button class="increase">+</button>
            </div>

            <strong>${formatPrice(itemTotal)}</strong>

            <button class="remove-btn">Remove</button>
        `;

        row.querySelector(".decrease").addEventListener("click", () => {
            changeQuantity(item.id, -1);
        });

        row.querySelector(".increase").addEventListener("click", () => {
            changeQuantity(item.id, 1);
        });

        row.querySelector(".remove-btn").addEventListener("click", () => {
            removeFromCart(item.id);
        });

        cartContainer.appendChild(row);
    });

    if (cart.length === 0) {

        cartContainer.innerHTML =
            '<div class="empty-cart">Your shopping cart is empty.</div>';
    }

    // DELIVERY CALCULATION
    const delivery = subtotal === 0 || subtotal >= 1000 ? 0 : 50;

    const grandTotal = subtotal + delivery;

    document.getElementById("cart-count").textContent = totalItems;

    document.getElementById("total-items").textContent = totalItems;

    document.getElementById("subtotal").textContent =
        formatPrice(subtotal);

    document.getElementById("delivery").textContent =
        formatPrice(delivery);

    document.getElementById("grand-total").textContent =
        formatPrice(grandTotal);
}


// ===================================
// NOTIFICATION
// ===================================

function showToast(message) {

    const toast = document.getElementById("toast");

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2000);
}


// ===================================
// EVENT LISTENERS
// ===================================

search.addEventListener("input", filterProducts);

category.addEventListener("change", filterProducts);

minPrice.addEventListener("input", filterProducts);

maxPrice.addEventListener("input", filterProducts);

sort.addEventListener("change", filterProducts);


// RESET FILTERS

document.getElementById("reset-filters")
    .addEventListener("click", () => {

        search.value = "";

        category.value = "All";

        minPrice.value = "";

        maxPrice.value = "";

        sort.value = "default";

        filterProducts();
    });


// CHECKOUT PREVIEW

document.getElementById("checkout-btn")
    .addEventListener("click", () => {

        if (cart.length === 0) {
            showToast("Your cart is empty!");
            return;
        }

        showToast("Checkout will be implemented in the next stage!");
    });


// INITIALIZE WEBSITE

filterProducts();

renderCart();
