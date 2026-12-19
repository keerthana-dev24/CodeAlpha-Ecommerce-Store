// ===============================================
// SHOPEASE - STORE, DEMO ACCOUNT & ORDER EXPERIENCE
// Existing 30-product catalogue is preserved.
// ===============================================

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

// ---------- Storage helpers ----------
const STORAGE = {
  users: "shopease_users_v2",
  session: "shopease_session_v2",
  cart: "shopease_cart_v2",
  wishlist: "shopease_wishlist_v2",
  orders: "shopease_orders_v2"
};

function readJSON(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}
function writeJSON(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
function currentSession() {
  try { return JSON.parse(localStorage.getItem(STORAGE.session) || sessionStorage.getItem(STORAGE.session) || "null"); }
  catch { return null; }
}
function currentUser() {
  const session = currentSession();
  if (!session?.userId) return null;
  return readJSON(STORAGE.users, []).find(user => user.id === session.userId) || null;
}
function getCart() { return readJSON(STORAGE.cart, []); }
function setCart(value) { writeJSON(STORAGE.cart, value); }
function getWishlist() { return readJSON(STORAGE.wishlist, []); }
function setWishlist(value) { writeJSON(STORAGE.wishlist, value); }
function getOrders() { return readJSON(STORAGE.orders, []); }
function setOrders(value) { writeJSON(STORAGE.orders, value); }
function formatPrice(price) { return "₹" + Number(price || 0).toLocaleString("en-IN"); }
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]));
}

let cart = getCart();
let pendingCheckout = false;
let lastCreatedOrderId = null;

// ---------- Common UI helpers ----------
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2600);
}
function openModal(id) {
  const modal = document.getElementById(id);
  modal.hidden = false;
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  const firstInput = modal.querySelector("input:not([type=hidden])");
  setTimeout(() => firstInput?.focus(), 50);
}
function closeModal(id) {
  const modal = document.getElementById(id);
  modal.hidden = true;
  modal.setAttribute("aria-hidden", "true");
  if (![...document.querySelectorAll(".modal-overlay")].some(item => !item.hidden)) {
    document.body.classList.remove("modal-open");
  }
}
function setAuthMode(mode) {
  document.querySelectorAll("[data-auth-tab]").forEach(button => button.classList.toggle("active", button.dataset.authTab === mode));
  document.getElementById("login-form").hidden = mode !== "login";
  document.getElementById("signup-form").hidden = mode !== "signup";
  document.getElementById("reset-form").hidden = true;
  document.getElementById("auth-tabs").hidden = false;
  document.getElementById("auth-title").textContent = mode === "login" ? "Welcome back!" : "Create your account";
  document.getElementById("auth-subtitle").textContent = mode === "login" ? "Sign in to continue shopping." : "Join ShopEase and keep your shopping organised.";
}
function openAuth(mode = "login", checkoutAfter = false) {
  pendingCheckout = checkoutAfter;
  setAuthMode(mode);
  ["login-error", "signup-error", "reset-error"].forEach(id => document.getElementById(id).textContent = "");
  openModal("auth-modal");
}
function updateNavbar() {
  const user = currentUser();
  document.getElementById("open-login").hidden = !!user;
  document.getElementById("open-signup").hidden = !!user;
  const dashboardButton = document.getElementById("account-dashboard");
  dashboardButton.hidden = !user;
  if (user) dashboardButton.textContent = `Hi, ${user.name.split(" ")[0]} ▾`;
}
function switchMainView(view) {
  const isDashboard = view === "dashboard";
  document.getElementById("storefront").hidden = isDashboard;
  document.getElementById("customer-dashboard").hidden = !isDashboard;
  document.querySelector(".footer").hidden = isDashboard;
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function showDashboardTab(tabName) {
  document.querySelectorAll("[data-dashboard-tab]").forEach(button => button.classList.toggle("active", button.dataset.dashboardTab === tabName));
  document.querySelectorAll("[data-dashboard-panel]").forEach(panel => panel.classList.toggle("active", panel.dataset.dashboardPanel === tabName));
}

// ---------- Product catalogue ----------
const container = document.getElementById("products-container");
const search = document.getElementById("search");
const category = document.getElementById("category");
const minPrice = document.getElementById("min-price");
const maxPrice = document.getElementById("max-price");
const sort = document.getElementById("sort");

function displayProducts(items) {
  container.innerHTML = "";
  document.getElementById("empty-message").style.display = items.length ? "none" : "block";
  document.getElementById("result-text").textContent = `Showing ${items.length} of ${products.length} products`;
  const wishlist = getWishlist();

  items.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";
    const isSaved = wishlist.includes(product.id);
    card.innerHTML = `
      <div class="product-image-wrap">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <button class="wishlist-toggle ${isSaved ? "saved" : ""}" type="button" data-wishlist-id="${product.id}" aria-label="${isSaved ? "Remove from" : "Add to"} wishlist">${isSaved ? "♥" : "♡"}</button>
      </div>
      <div class="product-info">
        <small>${product.category}</small>
        <h3>${product.name}</h3>
        <p class="price">${formatPrice(product.price)}</p>
        <button class="add-btn" type="button">Add to Cart +</button>
      </div>`;
    card.querySelector(".add-btn").addEventListener("click", () => addToCart(product.id));
    card.querySelector(".wishlist-toggle").addEventListener("click", () => toggleWishlist(product.id));
    container.appendChild(card);
  });
}

function filterProducts() {
  const searchValue = search.value.toLowerCase().trim();
  const selectedCategory = category.value;
  const min = minPrice.value === "" ? 0 : Number(minPrice.value);
  const max = maxPrice.value === "" ? Infinity : Number(maxPrice.value);
  let filtered = products.filter(product =>
    product.name.toLowerCase().includes(searchValue) &&
    (selectedCategory === "all" || product.category === selectedCategory) &&
    product.price >= min && product.price <= max
  );
  if (sort.value === "low-high") filtered.sort((a, b) => a.price - b.price);
  if (sort.value === "high-low") filtered.sort((a, b) => b.price - a.price);
  if (sort.value === "name") filtered.sort((a, b) => a.name.localeCompare(b.name));
  displayProducts(filtered);
  updateAnalytics(filtered);
}

function updateAnalytics(items) {
  const ids = ["lowest-price", "highest-price", "average-price", "lowest-name", "highest-name"];
  if (!items.length) {
    ids.forEach(id => document.getElementById(id).textContent = "—");
    document.getElementById("product-count").textContent = "0";
    document.getElementById("lowest-name").textContent = "No products";
    document.getElementById("highest-name").textContent = "No products";
    return;
  }
  const prices = items.map(product => product.price);
  const lowest = Math.min(...prices);
  const highest = Math.max(...prices);
  const average = Math.round(prices.reduce((sum, price) => sum + price, 0) / prices.length);
  document.getElementById("lowest-price").textContent = formatPrice(lowest);
  document.getElementById("highest-price").textContent = formatPrice(highest);
  document.getElementById("average-price").textContent = formatPrice(average);
  document.getElementById("product-count").textContent = items.length;
  document.getElementById("lowest-name").textContent = items.find(p => p.price === lowest).name;
  document.getElementById("highest-name").textContent = items.find(p => p.price === highest).name;
}

// ---------- Cart ----------
function addToCart(id) {
  const existing = cart.find(item => item.id === id);
  if (existing) existing.quantity++;
  else cart.push({ id, quantity: 1 });
  setCart(cart);
  renderCart();
  const product = products.find(p => p.id === id);
  showToast(`${product.name} added to cart!`);
}
function changeQuantity(id, amount) {
  const item = cart.find(entry => entry.id === id);
  if (!item) return;
  item.quantity += amount;
  if (item.quantity <= 0) cart = cart.filter(entry => entry.id !== id);
  setCart(cart);
  renderCart();
}
function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  setCart(cart);
  renderCart();
}
function cartTotals() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
  const delivery = subtotal === 0 || subtotal >= 1000 ? 0 : 50;
  return { totalItems, subtotal, delivery, grandTotal: subtotal + delivery };
}
function renderCart() {
  const cartContainer = document.getElementById("cart-items");
  cartContainer.innerHTML = "";
  cart = cart.filter(item => products.some(product => product.id === item.id));
  let totals = cartTotals();
  if (!cart.length) {
    cartContainer.innerHTML = '<div class="empty-cart">Your shopping cart is empty. Explore our collection to get started.</div>';
  } else {
    cart.forEach(item => {
      const product = products.find(p => p.id === item.id);
      const row = document.createElement("div");
      row.className = "cart-row";
      row.innerHTML = `
        <div class="cart-product-name"><h4>${product.name}</h4><small>${formatPrice(product.price)} each</small></div>
        <div class="quantity-controls"><button class="decrease" type="button" aria-label="Decrease quantity">−</button><span>${item.quantity}</span><button class="increase" type="button" aria-label="Increase quantity">+</button></div>
        <strong>${formatPrice(product.price * item.quantity)}</strong>
        <button class="remove-btn" type="button">Remove</button>`;
      row.querySelector(".decrease").addEventListener("click", () => changeQuantity(item.id, -1));
      row.querySelector(".increase").addEventListener("click", () => changeQuantity(item.id, 1));
      row.querySelector(".remove-btn").addEventListener("click", () => removeFromCart(item.id));
      cartContainer.appendChild(row);
    });
  }
  setCart(cart);
  document.getElementById("cart-count").textContent = totals.totalItems;
  document.getElementById("total-items").textContent = totals.totalItems;
  document.getElementById("subtotal").textContent = formatPrice(totals.subtotal);
  document.getElementById("delivery").textContent = formatPrice(totals.delivery);
  document.getElementById("grand-total").textContent = formatPrice(totals.grandTotal);
}

// ---------- Wishlist ----------
function toggleWishlist(id) {
  const wishlist = getWishlist();
  const exists = wishlist.includes(id);
  setWishlist(exists ? wishlist.filter(item => item !== id) : [...wishlist, id]);
  filterProducts();
  if (currentUser()) renderDashboard();
  showToast(exists ? "Removed from your wishlist" : "Saved to your wishlist 💜");
}
function renderWishlist() {
  const target = document.getElementById("dashboard-wishlist");
  const wishlist = getWishlist();
  const savedProducts = products.filter(product => wishlist.includes(product.id));
  target.innerHTML = "";
  if (!savedProducts.length) {
    target.innerHTML = '<div class="dashboard-empty"><span>♡</span><h3>Your wishlist is waiting</h3><p>Tap the heart on any product to save it here.</p><button class="primary-action" id="wishlist-shop-button" type="button">Explore products →</button></div>';
    document.getElementById("wishlist-shop-button").addEventListener("click", goToStore);
    return;
  }
  savedProducts.forEach(product => {
    const card = document.createElement("article");
    card.className = "wishlist-card";
    card.innerHTML = `<img src="${product.image}" alt="${product.name}"><div><small>${product.category}</small><h3>${product.name}</h3><strong>${formatPrice(product.price)}</strong><div class="wishlist-card-actions"><button class="add-btn" type="button">Add to cart</button><button class="remove-wishlist" type="button">Remove</button></div></div>`;
    card.querySelector(".add-btn").addEventListener("click", () => addToCart(product.id));
    card.querySelector(".remove-wishlist").addEventListener("click", () => toggleWishlist(product.id));
    target.appendChild(card);
  });
}

// ---------- Demo account authentication ----------
async function hashPassword(password, salt) {
  const data = new TextEncoder().encode(`${salt}:${password}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2, "0")).join("");
}
function setSession(user, remember) {
  const session = JSON.stringify({ userId: user.id, signedInAt: Date.now() });
  localStorage.removeItem(STORAGE.session);
  sessionStorage.removeItem(STORAGE.session);
  (remember ? localStorage : sessionStorage).setItem(STORAGE.session, session);
}
function signOut() {
  localStorage.removeItem(STORAGE.session);
  sessionStorage.removeItem(STORAGE.session);
  switchMainView("store");
  updateNavbar();
  showToast("You have been signed out.");
}
function passwordStrength(password) {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  return score;
}
function updatePasswordStrength() {
  const password = document.getElementById("signup-password").value;
  const score = passwordStrength(password);
  const bar = document.getElementById("password-strength-bar");
  bar.style.width = `${score * 25}%`;
  bar.dataset.level = score <= 1 ? "weak" : score <= 2 ? "medium" : "strong";
  document.getElementById("password-strength-text").textContent = !password ? "Use 8+ characters with letters and numbers." : score <= 1 ? "Password strength: Weak" : score <= 2 ? "Password strength: Fair" : "Password strength: Strong";
}
function enterAccount(user) {
  updateNavbar();
  closeModal("auth-modal");
  if (pendingCheckout) {
    pendingCheckout = false;
    openCheckout();
  } else {
    renderDashboard();
    switchMainView("dashboard");
  }
}

document.getElementById("login-form").addEventListener("submit", async event => {
  event.preventDefault();
  const email = document.getElementById("login-email").value.trim().toLowerCase();
  const password = document.getElementById("login-password").value;
  const error = document.getElementById("login-error");
  error.textContent = "";
  const user = readJSON(STORAGE.users, []).find(entry => entry.email === email);
  if (!user) { error.textContent = "No account found for this email. Please sign up first."; return; }
  try {
    const hashed = await hashPassword(password, user.salt);
    if (hashed !== user.passwordHash) { error.textContent = "Incorrect password. Please try again."; return; }
    setSession(user, document.getElementById("remember-me").checked);
    enterAccount(user);
    showToast(`Welcome back, ${user.name.split(" ")[0]}!`);
  } catch {
    error.textContent = "Secure browser storage is unavailable. Run the site through localhost.";
  }
});

document.getElementById("signup-form").addEventListener("submit", async event => {
  event.preventDefault();
  const name = document.getElementById("signup-name").value.trim();
  const email = document.getElementById("signup-email").value.trim().toLowerCase();
  const password = document.getElementById("signup-password").value;
  const confirm = document.getElementById("signup-confirm").value;
  const error = document.getElementById("signup-error");
  error.textContent = "";
  if (name.length < 2) { error.textContent = "Please enter your full name."; return; }
  if (password.length < 8 || !/[A-Za-z]/.test(password) || !/\d/.test(password)) { error.textContent = "Use at least 8 characters, including a letter and a number."; return; }
  if (password !== confirm) { error.textContent = "Your passwords do not match."; return; }
  if (!document.getElementById("accept-terms").checked) { error.textContent = "Please accept the demo account notice."; return; }
  const users = readJSON(STORAGE.users, []);
  if (users.some(user => user.email === email)) { error.textContent = "This email already has an account. Please log in."; return; }
  try {
    const salt = crypto.randomUUID();
    const user = { id: crypto.randomUUID(), name, email, phone: "", salt, passwordHash: await hashPassword(password, salt), createdAt: new Date().toISOString() };
    users.push(user);
    writeJSON(STORAGE.users, users);
    setSession(user, true);
    enterAccount(user);
    showToast("Your ShopEase demo account is ready!");
  } catch {
    error.textContent = "Could not create the demo account. Please run the website on localhost and try again.";
  }
});

document.getElementById("show-reset").addEventListener("click", () => {
  document.getElementById("login-form").hidden = true;
  document.getElementById("signup-form").hidden = true;
  document.getElementById("auth-tabs").hidden = true;
  document.getElementById("reset-form").hidden = false;
  document.getElementById("auth-title").textContent = "Reset demo password";
  document.getElementById("auth-subtitle").textContent = "Update the password for this browser-only account.";
  document.getElementById("reset-email").value = document.getElementById("login-email").value;
});
document.getElementById("back-to-login").addEventListener("click", () => setAuthMode("login"));
document.getElementById("reset-form").addEventListener("submit", async event => {
  event.preventDefault();
  const email = document.getElementById("reset-email").value.trim().toLowerCase();
  const password = document.getElementById("reset-password").value;
  const error = document.getElementById("reset-error");
  const users = readJSON(STORAGE.users, []);
  const index = users.findIndex(user => user.email === email);
  if (index < 0) { error.textContent = "No demo account matches this email."; return; }
  if (password.length < 8 || !/[A-Za-z]/.test(password) || !/\d/.test(password)) { error.textContent = "Use at least 8 characters, including a letter and a number."; return; }
  users[index].salt = crypto.randomUUID();
  users[index].passwordHash = await hashPassword(password, users[index].salt);
  writeJSON(STORAGE.users, users);
  setAuthMode("login");
  document.getElementById("login-email").value = email;
  showToast("Demo password updated. Please log in.");
});

document.getElementById("signup-password").addEventListener("input", updatePasswordStrength);

document.querySelectorAll("[data-auth-tab]").forEach(button => button.addEventListener("click", () => setAuthMode(button.dataset.authTab)));
document.querySelectorAll("[data-switch-auth]").forEach(button => button.addEventListener("click", () => setAuthMode(button.dataset.switchAuth)));
document.querySelectorAll("[data-toggle-password]").forEach(button => button.addEventListener("click", () => {
  const input = document.getElementById(button.dataset.togglePassword);
  input.type = input.type === "password" ? "text" : "password";
  button.textContent = input.type === "password" ? "◉" : "◎";
}));

// ---------- Customer dashboard ----------
function orderCardMarkup(order, compact = false) {
  const date = new Date(order.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  const productsMarkup = order.items.map(item => `<li>${item.name} <span>× ${item.quantity}</span></li>`).join("");
  return `<article class="dashboard-order-card ${compact ? "compact" : ""}">
    <div class="order-card-top"><div><small>ORDER ID</small><strong>${order.id}</strong><small>${date}</small></div><span class="order-status">${order.status || "Confirmed"}</span></div>
    <div class="order-card-middle"><ul>${productsMarkup}</ul><strong>${formatPrice(order.grandTotal)}</strong></div>
    ${compact ? "" : `<div class="order-card-bottom"><span>Payment: ${order.paymentMethod}</span><button class="text-action track-order-btn" data-track-order="${order.id}" type="button">${order.showTracking ? "Hide tracking" : "Track order →"}</button></div><div class="order-tracking ${order.showTracking ? "visible" : ""}" id="tracking-${order.id}"><div class="tracking-node done"><span>✓</span><small>Confirmed</small></div><div class="tracking-line"></div><div class="tracking-node"><span>2</span><small>Processing</small></div><div class="tracking-line"></div><div class="tracking-node"><span>3</span><small>Shipped</small></div><div class="tracking-line"></div><div class="tracking-node"><span>4</span><small>Delivered</small></div><p>Demo tracking timeline only; no courier update is connected.</p></div>`}
  </article>`;
}
function renderOrders() {
  const user = currentUser();
  const orders = user ? getOrders().filter(order => order.userId === user.id).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)) : [];
  const recent = document.getElementById("dashboard-recent-orders");
  const all = document.getElementById("dashboard-orders");
  recent.innerHTML = orders.length ? orders.slice(0, 2).map(order => orderCardMarkup(order, true)).join("") : '<div class="dashboard-empty compact-empty"><span>📦</span><h3>No orders yet</h3><p>Your placed orders will appear here.</p></div>';
  all.innerHTML = orders.length ? orders.map(order => orderCardMarkup(order)).join("") : '<div class="dashboard-empty"><span>📦</span><h3>Your first order is waiting</h3><p>Explore the collection and place a demo order to see it here.</p><button class="primary-action" id="orders-shop-button" type="button">Start shopping →</button></div>';
  document.getElementById("orders-shop-button")?.addEventListener("click", goToStore);
  all.querySelectorAll("[data-track-order]").forEach(button => button.addEventListener("click", () => {
    const id = button.dataset.trackOrder;
    const order = getOrders().find(item => item.id === id);
    if (!order) return;
    order.showTracking = !order.showTracking;
    setOrders(getOrders().map(item => item.id === id ? order : item));
    renderOrders();
  }));
}
function renderDashboard() {
  const user = currentUser();
  if (!user) { switchMainView("store"); openAuth("login"); return; }
  document.getElementById("dashboard-user-name").textContent = user.name.split(" ")[0];
  document.getElementById("dashboard-side-name").textContent = user.name;
  document.getElementById("dashboard-side-email").textContent = user.email;
  document.getElementById("dashboard-avatar").textContent = user.name.charAt(0).toUpperCase();
  document.getElementById("profile-name").value = user.name;
  document.getElementById("profile-email").value = user.email;
  document.getElementById("profile-phone").value = user.phone || "";
  const orders = getOrders().filter(order => order.userId === user.id);
  const wishlist = getWishlist();
  document.getElementById("dashboard-order-count").textContent = orders.length;
  document.getElementById("dashboard-wishlist-count").textContent = wishlist.length;
  document.getElementById("dashboard-spent").textContent = formatPrice(orders.reduce((sum, order) => sum + order.grandTotal, 0));
  renderOrders();
  renderWishlist();
}
function goToStore() {
  switchMainView("store");
  document.getElementById("catalogue").scrollIntoView({ behavior: "smooth" });
}
document.querySelectorAll("[data-dashboard-tab]").forEach(button => button.addEventListener("click", () => showDashboardTab(button.dataset.dashboardTab)));
document.querySelectorAll("[data-open-tab]").forEach(button => button.addEventListener("click", () => showDashboardTab(button.dataset.openTab)));
document.getElementById("dashboard-shop-now").addEventListener("click", goToStore);
document.getElementById("back-to-store").addEventListener("click", goToStore);
document.getElementById("logout-button").addEventListener("click", signOut);
document.getElementById("profile-form").addEventListener("submit", event => {
  event.preventDefault();
  const user = currentUser();
  if (!user) return;
  const name = document.getElementById("profile-name").value.trim();
  const phone = document.getElementById("profile-phone").value.trim();
  if (name.length < 2) { showToast("Please enter your full name."); return; }
  if (phone && !/^\d{10}$/.test(phone)) { showToast("Enter a valid 10-digit phone number."); return; }
  const users = readJSON(STORAGE.users, []);
  const index = users.findIndex(entry => entry.id === user.id);
  users[index] = { ...users[index], name, phone };
  writeJSON(STORAGE.users, users);
  updateNavbar();
  renderDashboard();
  showToast("Profile updated successfully.");
});

// ---------- Checkout flow ----------
function setCheckoutStep(step) {
  document.getElementById("checkout-address-form").hidden = step !== 1;
  document.getElementById("checkout-payment-panel").hidden = step !== 2;
  document.getElementById("checkout-review-panel").hidden = step !== 3;
  document.getElementById("checkout-success-panel").hidden = step !== 4;
  document.querySelectorAll("[data-checkout-indicator]").forEach(item => {
    const number = Number(item.dataset.checkoutIndicator);
    item.classList.toggle("active", number === step);
    item.classList.toggle("complete", number < step);
  });
}
function openCheckout() {
  if (!cart.length) { showToast("Your cart is empty!"); return; }
  const user = currentUser();
  if (!user) { openAuth("login", true); showToast("Please sign in before checkout."); return; }
  document.getElementById("checkout-name").value = user.name;
  document.getElementById("checkout-email").value = user.email;
  document.getElementById("checkout-phone").value = user.phone || "";
  document.getElementById("address-error").textContent = "";
  document.querySelector('input[name="payment-method"][value="Cash on Delivery"]').checked = true;
  document.querySelectorAll(".payment-choice").forEach((label, index) => label.classList.toggle("selected", index === 0));
  setCheckoutStep(1);
  openModal("checkout-modal");
}
function createReview() {
  const items = cart.map(item => {
    const product = products.find(p => p.id === item.id);
    return { ...product, quantity: item.quantity };
  });
  const totals = cartTotals();
  document.getElementById("checkout-review-items").innerHTML = items.map(item => `<div><span>${item.name} × ${item.quantity}</span><strong>${formatPrice(item.price * item.quantity)}</strong></div>`).join("") + `<div><span>Subtotal</span><strong>${formatPrice(totals.subtotal)}</strong></div><div><span>Delivery</span><strong>${formatPrice(totals.delivery)}</strong></div>`;
  const address = ["checkout-name", "checkout-phone", "checkout-email", "checkout-address", "checkout-city", "checkout-pin"].map(id => document.getElementById(id).value.trim());
  document.getElementById("checkout-review-address").innerHTML = `<strong>Deliver to</strong><p>${escapeHTML(address[0])} · ${escapeHTML(address[1])}<br>${escapeHTML(address[3])}, ${escapeHTML(address[4])} – ${escapeHTML(address[5])}<br>${escapeHTML(address[2])}</p>`;
  document.getElementById("checkout-review-total").textContent = formatPrice(totals.grandTotal);
}
document.getElementById("checkout-address-form").addEventListener("submit", event => {
  event.preventDefault();
  const phone = document.getElementById("checkout-phone").value.trim();
  const pin = document.getElementById("checkout-pin").value.trim();
  const error = document.getElementById("address-error");
  if (!/^\d{10}$/.test(phone)) { error.textContent = "Enter a valid 10-digit phone number."; return; }
  if (!/^\d{6}$/.test(pin)) { error.textContent = "Enter a valid 6-digit PIN code."; return; }
  error.textContent = "";
  setCheckoutStep(2);
});
document.querySelectorAll('input[name="payment-method"]').forEach(radio => radio.addEventListener("change", () => {
  document.querySelectorAll(".payment-choice").forEach(label => label.classList.toggle("selected", label.querySelector("input").checked));
}));
document.getElementById("back-to-address").addEventListener("click", () => setCheckoutStep(1));
document.getElementById("to-order-review").addEventListener("click", () => { createReview(); setCheckoutStep(3); });
document.getElementById("back-to-payment").addEventListener("click", () => setCheckoutStep(2));
document.getElementById("place-demo-order").addEventListener("click", () => {
  const user = currentUser();
  if (!user || !cart.length) { closeModal("checkout-modal"); showToast("Please sign in and add products first."); return; }
  const totals = cartTotals();
  const order = {
    id: `SE-${Date.now().toString().slice(-8)}`,
    userId: user.id,
    items: cart.map(item => { const product = products.find(p => p.id === item.id); return { id: item.id, name: product.name, category: product.category, price: product.price, quantity: item.quantity }; }),
    subtotal: totals.subtotal,
    delivery: totals.delivery,
    grandTotal: totals.grandTotal,
    paymentMethod: document.querySelector('input[name="payment-method"]:checked').value,
    address: { name: document.getElementById("checkout-name").value.trim(), phone: document.getElementById("checkout-phone").value.trim(), email: document.getElementById("checkout-email").value.trim(), street: document.getElementById("checkout-address").value.trim(), city: document.getElementById("checkout-city").value.trim(), pin: document.getElementById("checkout-pin").value.trim() },
    status: "Confirmed",
    createdAt: new Date().toISOString()
  };
  setOrders([...getOrders(), order]);
  lastCreatedOrderId = order.id;
  cart = [];
  setCart(cart);
  renderCart();
  document.getElementById("checkout-success-id").textContent = `Order ID: ${order.id}`;
  setCheckoutStep(4);
});
document.getElementById("view-new-order").addEventListener("click", () => {
  closeModal("checkout-modal");
  renderDashboard();
  switchMainView("dashboard");
  showDashboardTab("orders");
});

// ---------- Navbar, modal controls and filters ----------
document.getElementById("open-login").addEventListener("click", () => openAuth("login"));
document.getElementById("open-signup").addEventListener("click", () => openAuth("signup"));
document.getElementById("account-dashboard").addEventListener("click", () => { renderDashboard(); switchMainView("dashboard"); showDashboardTab("overview"); });
document.querySelectorAll(".nav-links a, .cart-link").forEach(link => link.addEventListener("click", () => {
  if (!document.getElementById("customer-dashboard").hidden) switchMainView("store");
}));
document.querySelectorAll("[data-close-modal]").forEach(button => button.addEventListener("click", () => closeModal(button.dataset.closeModal)));
document.querySelectorAll(".modal-overlay").forEach(overlay => overlay.addEventListener("click", event => { if (event.target === overlay) closeModal(overlay.id); }));
document.addEventListener("keydown", event => { if (event.key === "Escape") document.querySelectorAll(".modal-overlay:not([hidden])").forEach(modal => closeModal(modal.id)); });
search.addEventListener("input", filterProducts);
category.addEventListener("change", filterProducts);
minPrice.addEventListener("input", filterProducts);
maxPrice.addEventListener("input", filterProducts);
sort.addEventListener("change", filterProducts);
document.getElementById("reset-filters").addEventListener("click", () => {
  search.value = "";
  category.value = "all";
  minPrice.value = "";
  maxPrice.value = "";
  sort.value = "default";
  filterProducts();
});
document.getElementById("checkout-btn").addEventListener("click", openCheckout);

// Category tiles preselect their matching filter.
document.querySelectorAll(".category-card").forEach(card => card.addEventListener("click", () => {
  const label = card.querySelector("h3")?.textContent;
  if (["Electronics", "Fashion", "Accessories"].includes(label)) {
    category.value = label;
    filterProducts();
  }
}));

// ---------- Initial render ----------
filterProducts();
renderCart();
updateNavbar();
if (currentUser()) updateNavbar();
