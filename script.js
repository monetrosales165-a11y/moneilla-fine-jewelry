
/* ======================================
   MONEILLA FINE JEWELRY STORE
====================================== */

// PRODUCT DATA
const products = [];

const catalog = {
    Necklaces: {
        names: [
            "Golden Heart Necklace", "Pearl Pendant Necklace",
            "Classic Gold Chain", "Crystal Drop Necklace",
            "Elegant Layered Necklace", "Dainty Flower Necklace",
            "Luna Pendant Necklace", "Golden Butterfly Necklace",
            "Minimalist Circle Necklace", "Royal Pearl Necklace"
        ],
        descriptions: [
            "A delicate gold heart pendant designed to add a romantic touch to everyday outfits.",
            "A luminous pearl pendant paired with a fine chain for a graceful, classic look.",
            "A versatile polished gold chain that layers beautifully or shines on its own.",
            "A sparkling crystal drop pendant that brings refined brilliance to special occasions.",
            "Two graceful layers create dimension and an effortlessly styled finish.",
            "A petite floral pendant inspired by delicate blooms and feminine details.",
            "A moon-inspired pendant with a soft celestial look for day or evening.",
            "A charming butterfly design that adds a light, graceful accent.",
            "A simple circular pendant with clean lines and timeless appeal.",
            "A pearl-centered design with an elegant, statement-making finish."
        ],
        price: 15000,
        images: [
            "images/necklace1.jpg", "images/necklace2.jpg",
            "images/necklace3.jpg", "images/necklace4.jpg",
            "images/necklace5.jpg", "images/necklace6.jpg",
            "images/necklace7.jpg", "images/necklace8.jpg",
            "images/necklace9.jpg", "images/necklace10.jpg"
        ]
    },

    Bracelets: {
        names: [
            "Golden Charm Bracelet", "Pearl Beaded Bracelet",
            "Classic Chain Bracelet", "Crystal Tennis Bracelet",
            "Elegant Heart Bracelet", "Dainty Gold Bracelet",
            "Floral Charm Bracelet", "Luxury Link Bracelet",
            "Minimalist Cuff Bracelet", "Diamond Style Bracelet"
        ],
        descriptions: [
            "A polished gold bracelet finished with a decorative charm for a refined everyday accent.",
            "Glossy pearl beads create a soft, classic bracelet with timeless appeal.",
            "A clean gold chain bracelet that pairs easily with a watch or other jewelry.",
            "A line of shimmering crystal accents gives this bracelet a bright, elegant finish.",
            "A delicate heart detail makes this bracelet a thoughtful, romantic accessory.",
            "A slim gold design made for subtle shine and effortless layering.",
            "A floral charm adds a graceful nature-inspired detail to the wrist.",
            "Bold interlocking links create a modern bracelet with a luxurious look.",
            "A smooth cuff silhouette offers a minimalist accent with polished shine.",
            "A sparkling stone-inspired design brings a touch of glamour to evening looks."
        ],
        price: 10000,
        images: [
            "images/bracelet1.jpg", "images/bracelet2.jpg",
            "images/bracelet3.jpg", "images/bracelet4.jpg",
            "images/bracelet5.jpg", "images/bracelet6.jpg",
            "images/bracelet7.jpg", "images/bracelet8.jpg",
            "images/bracelet9.jpg", "images/bracelet10.jpg"
        ]
    },

    Rings: {
        names: [
            "Golden Promise Ring", "Crystal Solitaire Ring",
            "Classic Gold Band", "Pearl Flower Ring",
            "Elegant Heart Ring", "Dainty Diamond Ring",
            "Royal Crown Ring", "Minimalist Open Ring",
            "Golden Twist Ring", "Eternal Love Ring"
        ],
        descriptions: [
            "A polished promise-style ring with a graceful design for meaningful everyday wear.",
            "A brilliant solitaire-inspired centerpiece creates a classic, sparkling statement.",
            "A smooth gold band with a simple silhouette for versatile styling.",
            "A delicate floral arrangement adds a soft decorative touch to this ring.",
            "A heart-inspired design brings a romantic accent to your jewelry collection.",
            "A petite stone-accented ring made for subtle sparkle and easy layering.",
            "A crown-inspired silhouette adds regal detail to a standout ring.",
            "An open-band design offers a modern look with an airy, minimalist feel.",
            "Twisting gold lines create movement and a distinctive polished finish.",
            "A timeless design symbolizing connection, finished with elegant shine."
        ],
        price: 10000,
        images: [
            "images/ring1.jpg", "images/ring2.jpg",
            "images/ring3.jpg", "images/ring4.jpg",
            "images/ring5.jpg", "images/ring6.jpg",
            "images/ring7.jpg", "images/ring8.jpg",
            "images/ring9.jpg", "images/ring10.jpg"
        ]
    },

    Earrings: {
        names: [
            "Golden Pearl Earrings", "Crystal Drop Earrings",
            "Classic Gold Hoops", "Floral Stud Earrings",
            "Elegant Heart Earrings", "Dainty Star Earrings",
            "Luxury Teardrop Earrings", "Golden Butterfly Earrings",
            "Minimalist Pearl Studs", "Royal Glam Earrings"
        ],
        descriptions: [
            "Elegant pearl accents bring a graceful finish to these versatile earrings.",
            "A sparkling drop silhouette catches the light for a polished evening look.",
            "Classic gold hoops are an easy-to-style staple for any jewelry collection.",
            "Petite floral studs add a delicate, nature-inspired touch.",
            "Heart-shaped details create a sweet accent for everyday or special outfits.",
            "Star-inspired studs bring a subtle celestial sparkle to your look.",
            "A graceful teardrop shape adds movement and refined elegance.",
            "Butterfly details create a delicate statement with a playful finish.",
            "Simple pearl studs offer understated sophistication for daily wear.",
            "A glamorous design with a statement finish for memorable occasions."
        ],
        price: 5000,
        images: [
            "images/earring1.jpg", "images/earring2.jpg",
            "images/earring3.jpg", "images/earring4.jpg",
            "images/earring5.jpg", "images/earring6.jpg",
            "images/earring7.jpg", "images/earring8.jpg",
            "images/earring9.jpg", "images/earring10.jpg"
        ]
    }
};

const initialStock = [15, 8, 3, 0, 12, 6, 2, 10, 0, 7];
const ringSizes = ["5", "6", "7", "8", "9", "10"];

let nextId = 1;

Object.entries(catalog).forEach(([category, data]) => {
    data.names.forEach((name, index) => {
        const product = {
            id: nextId++,
            name,
            category,
            price: data.price + index * 50,
            image: data.images[index],
            description: data.descriptions[index],
            sizes: category === "Rings" ? [...ringSizes] : [],
            stock: category === "Rings"
                ? {
                    "5": initialStock[index],
                    "6": initialStock[index],
                    "7": initialStock[index],
                    "8": initialStock[index],
                    "9": initialStock[index],
                    "10": initialStock[index]
                }
                : initialStock[index]
        };

        products.push(product);
    });
});

// ELEMENTS
const $ = id => document.getElementById(id);

const productGrid = $("productGrid");
const featuredProducts = $("featuredProducts");
const searchInput = $("searchInput");
const sortProducts = $("sortProducts");

const cartPanel = $("cartPanel");
const cartOverlay = $("cartOverlay");
const cartItems = $("cartItems");
const cartCount = $("cartCount");
const cartTotal = $("cartTotal");

const checkoutModal = $("checkoutModal");
const checkoutForm = $("checkoutForm");
const successModal = $("successModal");
const loginModal = $("loginModal");
const loginForm = $("loginForm");

let selectedCategory = "all";
let pendingCheckout = false;
let currentCustomer = readStorage("moneillaDemoCustomer", null);

// STORAGE
function readStorage(key, fallback) {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return value ?? fallback;
    } catch {
        return fallback;
    }
}

let cart = readStorage("moneillaCart", []);
let savedStock = readStorage("moneillaStock", null);
let favorites = readStorage("moneillaFavorites", []);

if (!Array.isArray(cart)) cart = [];
if (!Array.isArray(favorites)) favorites = [];

// RESTORE SAVED STOCK
if (savedStock && typeof savedStock === "object") {
    products.forEach(product => {
        const stored = savedStock[product.id];

        if (stored !== undefined) {
            product.stock = stored;
        }
    });
}

function saveStock() {
    const stockData = {};

    products.forEach(product => {
        stockData[product.id] = product.stock;
    });

    localStorage.setItem("moneillaStock", JSON.stringify(stockData));
}

function saveCart() {
    localStorage.setItem("moneillaCart", JSON.stringify(cart));
}

function saveFavorites() {
    localStorage.setItem("moneillaFavorites", JSON.stringify(favorites));
}

function isFavorite(productId) {
    return favorites.includes(Number(productId));
}

function updateFavoritesCount() {
    const count = $("favoritesCount");
    if (count) count.textContent = favorites.length;
}

// DEMO CUSTOMER LOGIN
function updateLoginButton() {
    const button = $("loginToggle");
    if (!button) return;

    if (currentCustomer) {
        button.textContent = "Log Out";
    } else {
        button.textContent = "Log In";
    }
}

function openLogin() {
    if (loginModal) {
        loginModal.classList.add("active");
    }
}

function closeLogin() {
    if (loginModal) {
        loginModal.classList.remove("active");
    }
}

function loginCustomer(name, email) {
    currentCustomer = {
        name: name.trim(),
        email: email.trim()
    };

    localStorage.setItem(
        "moneillaDemoCustomer",
        JSON.stringify(currentCustomer)
    );

    updateLoginButton();
}

function logoutCustomer() {
    currentCustomer = null;

    localStorage.removeItem("moneillaDemoCustomer");

    updateLoginButton();

    alert("You have logged out successfully.");
}

const loginToggle = $("loginToggle");

if (loginToggle) {
    loginToggle.addEventListener("click", () => {
        if (currentCustomer) {
            logoutCustomer();
        } else {
            openLogin();
        }
    });
}

const closeLoginButton = $("closeLogin");

if (closeLoginButton) {
    closeLoginButton.addEventListener("click", closeLogin);
}

if (loginForm) {
    loginForm.addEventListener("submit", event => {
        event.preventDefault();

        const name = $("loginName").value.trim();
        const email = $("loginEmail").value.trim();

        if (!name || !email) {
            alert("Please enter your name and email address.");
            return;
        }

        loginCustomer(name, email);
        closeLogin();
        loginForm.reset();

        if (pendingCheckout) {
            pendingCheckout = false;

            $("customerName").value = currentCustomer.name;
            $("customerEmail").value = currentCustomer.email;

            checkoutModal.classList.add("active");
        } else {
            alert("Welcome to Moneilla Fine Jewelry!");
        }
    });
}

updateLoginButton();

// MONEY FORMAT
function money(amount) {
    return "₱" + Number(amount).toLocaleString("en-PH", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function getProduct(id) {
    return products.find(product => product.id === Number(id));
}

function getImage(product) {
    return product.image;
}

function getStock(product, size = "") {
    if (product.category === "Rings") {
        return Number(product.stock[size] || 0);
    }

    return Number(product.stock);
}

function stockInformation(quantity) {
    if (quantity <= 0) {
        return {
            text: "Out of Stock",
            className: "stock-unavailable"
        };
    }

    if (quantity <= 3) {
        return {
            text: `Only ${quantity} left`,
            className: "stock-low"
        };
    }

    return {
        text: `${quantity} Available`,
        className: "stock-available"
    };
}

// FAVORITES
function toggleFavorite(productId) {
    productId = Number(productId);

    if (isFavorite(productId)) {
        favorites = favorites.filter(id => id !== productId);
    } else {
        favorites.push(productId);
    }

    saveFavorites();
    refreshProducts();
    renderFavorites();
    updateFavoritesCount();
}

function renderFavorites() {
    const favoritesGrid = $("favoritesItems");

    if (!favoritesGrid) return;

    const favoriteProducts = products.filter(product =>
        isFavorite(product.id)
    );

    if (favoriteProducts.length === 0) {
        favoritesGrid.innerHTML = `
            <p class="empty-favorites">
                You have no favorite products yet.
            </p>
        `;
        return;
    }

    favoritesGrid.innerHTML = favoriteProducts
        .map(product => productCard(product))
        .join("");
}

// OPEN AND CLOSE FAVORITES PANEL
function openFavorites() {
    $("favoritesPanel").classList.add("active");
    $("favoritesOverlay").classList.add("active");

    renderFavorites();
}

function closeFavorites() {
    $("favoritesPanel").classList.remove("active");
    $("favoritesOverlay").classList.remove("active");
}

const favoritesToggle = $("favoritesToggle");
const closeFavoritesButton = $("closeFavorites");
const favoritesOverlay = $("favoritesOverlay");

if (favoritesToggle) {
    favoritesToggle.addEventListener("click", openFavorites);
}

if (closeFavoritesButton) {
    closeFavoritesButton.addEventListener("click", closeFavorites);
}

if (favoritesOverlay) {
    favoritesOverlay.addEventListener("click", closeFavorites);
}

// PRODUCT CARD
function productCard(product) {
    const isRing = product.category === "Rings";

    let totalStock = isRing
        ? Object.values(product.stock).reduce((sum, value) => sum + value, 0)
        : product.stock;

    const stock = stockInformation(totalStock);

    return `
        <article class="product-card">
            <button
                class="favorite-heart ${isFavorite(product.id) ? "is-favorite" : ""}"
                data-favorite="${product.id}"
                type="button"
                aria-label="${isFavorite(product.id) ? "Remove from" : "Add to"} favorites"
                aria-pressed="${isFavorite(product.id)}"
                title="${isFavorite(product.id) ? "Remove from favorites" : "Add to favorites"}"
            >${isFavorite(product.id) ? "♥" : "♡"}</button>

            <img class="product-image"
                src="${getImage(product)}"
                alt="${product.name}"
                loading="lazy">

            <div class="product-info">
                <span class="product-category">${product.category}</span>

                <h3>${product.name}</h3>

                <p class="product-description">
                    ${product.description}
                </p>

                <span class="product-price">
                    ${money(product.price)}
                </span>

                <span class="stock-label ${stock.className}">
                    ${stock.text}
                </span>

                ${isRing ? `
                    <label class="size-label" for="size-${product.id}">
                        Select Ring Size
                    </label>

                    <select class="ring-size" id="size-${product.id}">
                        <option value="">Choose a size</option>

                        ${product.sizes.map(size => `
                            <option value="${size}"
                                ${getStock(product, size) === 0 ? "disabled" : ""}>
                                Size ${size} — ${getStock(product, size)} available
                            </option>
                        `).join("")}
                    </select>
                ` : ""}

                <button
                    class="add-button"
                    data-action="add"
                    data-id="${product.id}"
                    type="button"
                    ${totalStock <= 0 ? "disabled" : ""}
                >
                    ${totalStock <= 0 ? "Out of Stock" : "Add to Cart"}
                </button>
            </div>
        </article>
    `;
}

// DISPLAY PRODUCTS
function refreshProducts() {
    let filteredProducts = [...products];

    if (selectedCategory !== "all") {
        filteredProducts = filteredProducts.filter(product =>
            product.category === selectedCategory
        );
    }

    const searchText = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    if (searchText) {
        filteredProducts = filteredProducts.filter(product =>
            product.name.toLowerCase().includes(searchText) ||
            product.category.toLowerCase().includes(searchText) ||
            product.description.toLowerCase().includes(searchText)
        );
    }

    if (sortProducts) {
        if (sortProducts.value === "low-high") {
            filteredProducts.sort((a, b) => a.price - b.price);
        }

        if (sortProducts.value === "high-low") {
            filteredProducts.sort((a, b) => b.price - a.price);
        }

        if (sortProducts.value === "name") {
            filteredProducts.sort((a, b) =>
                a.name.localeCompare(b.name)
            );
        }
    }

    if (productGrid) {
        productGrid.innerHTML = filteredProducts
            .map(product => productCard(product))
            .join("");
    }

    if (featuredProducts) {
        const featured = products.slice(0, 4);

        featuredProducts.innerHTML = featured
            .map(product => productCard(product))
            .join("");
    }

    updateFavoritesCount();
}

// CATEGORY FILTERS
document.querySelectorAll("[data-category]").forEach(button => {
    button.addEventListener("click", () => {
        selectedCategory = button.dataset.category;

        document.querySelectorAll("[data-category]").forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        refreshProducts();
    });
});

// SEARCH AND SORT
if (searchInput) {
    searchInput.addEventListener("input", refreshProducts);
}

if (sortProducts) {
    sortProducts.addEventListener("change", refreshProducts);
}

// FAVORITE BUTTON EVENTS
document.addEventListener("click", event => {
    const button = event.target.closest("[data-favorite]");

    if (!button) return;

    toggleFavorite(button.dataset.favorite);
});

// ADD TO CART
document.addEventListener("click", event => {
    const button = event.target.closest('[data-action="add"]');

    if (!button) return;

    const productId = Number(button.dataset.id);
    const product = getProduct(productId);

    if (!product) return;

    let size = "";

    if (product.category === "Rings") {
        const sizeSelect = $(`size-${product.id}`);

        if (!sizeSelect || !sizeSelect.value) {
            alert("Please select a ring size first.");
            return;
        }

        size = sizeSelect.value;
    }

    const availableStock = getStock(product, size);

    if (availableStock <= 0) {
        alert("Sorry, this product is out of stock.");
        return;
    }

    const existingItem = cart.find(item =>
        item.id === product.id && item.size === size
    );

    if (existingItem) {
        if (existingItem.quantity >= availableStock) {
            alert("You have reached the available stock.");
            return;
        }

        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            quantity: 1,
            size
        });
    }

    saveCart();
    renderCart();
    openCart();
});

// RENDER CART
function renderCart() {
    let total = 0;
    let quantity = 0;

    cart = cart.filter(item => getProduct(item.id));

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <p style="text-align:center;padding:35px;">
                Your shopping bag is empty.
            </p>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => {
            const product = getProduct(item.id);
            const subtotal = product.price * item.quantity;

            total += subtotal;
            quantity += item.quantity;

            return `
                <div class="cart-line">
                    <img src="${getImage(product)}" alt="${product.name}">

                    <div class="cart-line-info">
                        <h3>${product.name}</h3>

                        <p>${money(product.price)}</p>

                        ${item.size ? `
                            <p>Ring Size: ${item.size}</p>
                        ` : ""}

                        <div class="quantity-controls">
                            <button
                                data-cart="minus"
                                data-id="${item.id}"
                                data-size="${item.size}"
                                type="button">−</button>

                            <span>${item.quantity}</span>

                            <button
                                data-cart="plus"
                                data-id="${item.id}"
                                data-size="${item.size}"
                                type="button">+</button>

                            <button
                                class="remove-item"
                                data-cart="remove"
                                data-id="${item.id}"
                                data-size="${item.size}"
                                type="button">Remove</button>
                        </div>
                    </div>

                    <strong>${money(subtotal)}</strong>
                </div>
            `;
        }).join("");
    }

    cartCount.textContent = quantity;
    cartTotal.textContent = money(total);
    $("checkoutTotal").textContent = money(total);

    saveCart();
}

// CART BUTTONS
cartItems.addEventListener("click", event => {
    const button = event.target.closest("[data-cart]");

    if (!button) return;

    const id = Number(button.dataset.id);
    const size = button.dataset.size || "";

    const item = cart.find(item =>
        item.id === id && item.size === size
    );

    const product = getProduct(id);

    if (!item || !product) return;

    const action = button.dataset.cart;

    if (action === "plus") {
        if (item.quantity < getStock(product, size)) {
            item.quantity++;
        } else {
            alert("You have reached the available stock.");
        }
    }

    if (action === "minus") {
        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter(cartItem =>
                !(cartItem.id === id && cartItem.size === size)
            );
        }
    }

    if (action === "remove") {
        cart = cart.filter(cartItem =>
            !(cartItem.id === id && cartItem.size === size)
        );
    }

    renderCart();
});

// OPEN AND CLOSE CART
function openCart() {
    $("cartPanel").classList.add("active");
    $("cartOverlay").classList.add("active");
}

function closeCart() {
    $("cartPanel").classList.remove("active");
    $("cartOverlay").classList.remove("active");
}

$("cartToggle").addEventListener("click", openCart);
$("closeCart").addEventListener("click", closeCart);
$("cartOverlay").addEventListener("click", closeCart);

// CHECKOUT
$("checkoutButton").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }

    closeCart();

    // Require login before checkout
    if (!currentCustomer) {
        pendingCheckout = true;
        openLogin();
        return;
    }

    $("customerName").value = currentCustomer.name;
    $("customerEmail").value = currentCustomer.email;

    checkoutModal.classList.add("active");
});

$("closeCheckout").addEventListener("click", () => {
    checkoutModal.classList.remove("active");
});

// PRINTABLE RECEIPT
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[char]));
}

function renderReceipt(order) {
    $("receiptContent").innerHTML = `
        <div class="receipt-brand">
            MONEILLA <span>FINE JEWELRY</span>
        </div>

        <p class="receipt-tagline">
            Timeless beauty. Meaningful details.
        </p>

        <div class="receipt-rule"></div>

        <h3>ORDER RECEIPT</h3>

        <div class="receipt-meta">
            <p>
                <strong>Order No.:</strong>
                ${escapeHTML(order.orderNumber)}
            </p>

            <p>
                <strong>Date:</strong>
                ${escapeHTML(order.date)}
            </p>

            <p>
                <strong>Payment:</strong>
                ${escapeHTML(order.payment)}
            </p>
        </div>

        <div class="receipt-rule"></div>

        <h4>Customer Details</h4>

        <p>${escapeHTML(order.customer.name)}</p>
        <p>${escapeHTML(order.customer.email)}</p>
        <p>${escapeHTML(order.customer.phone)}</p>
        <p>${escapeHTML(order.customer.address)}</p>

        <div class="receipt-rule"></div>

        <h4>Purchased Items</h4>

        <div class="receipt-items">
            ${order.items.map(item => `
                <div class="receipt-item">
                    <div>
                        <strong>${escapeHTML(item.name)}</strong>

                        <small>
                            ${escapeHTML(item.category)}
                            ${item.size
                                ? " · Ring size " + escapeHTML(item.size)
                                : ""}
                        </small>

                        <small>
                            ${escapeHTML(item.description)}
                        </small>

                        <small>
                            ${item.quantity} × ${money(item.price)}
                        </small>
                    </div>

                    <strong>${money(item.subtotal)}</strong>
                </div>
            `).join("")}
        </div>

        <div class="receipt-rule"></div>

        <div class="receipt-total">
            <span>TOTAL</span>
            <strong>${money(order.total)}</strong>
        </div>

        <p class="receipt-thanks">
            Thank you for choosing Moneilla Fine Jewelry.
        </p>

        <p class="receipt-demo">
            Demo receipt for school project purposes.
        </p>
    `;
}

$("printReceipt").addEventListener("click", () => {
    window.print();
});

// PLACE DEMO ORDER
checkoutForm.addEventListener("submit", event => {
    event.preventDefault();

    if (!cart.length) {
        alert("Your cart is empty.");
        return;
    }

    const payment = document.querySelector(
        'input[name="payment"]:checked'
    );

    if (!payment) {
        alert("Please choose a payment method.");
        return;
    }

    // VERIFY STOCK
    for (const item of cart) {
        const product = getProduct(item.id);

        if (!product || item.quantity > getStock(product, item.size)) {
            alert(
                "One of your items no longer has enough stock. Please review your cart."
            );
            return;
        }
    }

    // DEDUCT STOCK
    cart.forEach(item => {
        const product = getProduct(item.id);

        if (product.category === "Rings") {
            product.stock[item.size] -= item.quantity;
        } else {
            product.stock -= item.quantity;
        }
    });

    saveStock();

    // ORDER INFORMATION
    const orderId = "MON-" + Math.random()
        .toString(36)
        .substring(2, 10)
        .toUpperCase();

    const orderDate = new Date();

    const customer = {
        name: $("customerName").value.trim(),
        email: $("customerEmail").value.trim(),
        phone: $("customerPhone").value.trim(),
        address: $("customerAddress").value.trim()
    };

    const receiptItems = cart.map(item => {
        const product = getProduct(item.id);

        return {
            name: product.name,
            description: product.description,
            category: product.category,
            size: item.size || "",
            quantity: item.quantity,
            price: product.price,
            subtotal: product.price * item.quantity
        };
    });

    const orderTotal = receiptItems.reduce(
        (sum, item) => sum + item.subtotal,
        0
    );

    const currentOrder = {
        orderNumber: orderId,
        payment: payment.value,
        customer,
        items: receiptItems,
        total: orderTotal,
        date: orderDate.toLocaleString("en-PH")
    };

    // DISPLAY RECEIPT
    $("orderNumber").textContent = orderId;
    $("orderPayment").textContent = payment.value;

    renderReceipt(currentOrder);

    // SAVE DEMO ORDER HISTORY
    const orders = readStorage("moneillaOrders", []);

    orders.push(currentOrder);

    localStorage.setItem(
        "moneillaOrders",
        JSON.stringify(orders)
    );

    // CLEAR CART
    cart = [];

    saveCart();
    renderCart();

    checkoutForm.reset();

    $("checkoutModal").classList.remove("active");
    $("successModal").classList.add("active");

    refreshProducts();
});

// SUCCESS
$("continueShopping").addEventListener("click", () => {
    $("successModal").classList.remove("active");

    $("shop").scrollIntoView({
        behavior: "smooth"
    });
});

// INITIALIZE WEBSITE
refreshProducts();
renderCart();
renderFavorites();
updateFavoritesCount();
updateLoginButton();
