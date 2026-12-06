const WHATSAPP_NUMBER = "917597045154";
const DRESS_SIZES = ["2", "3", "4", "5", "6", "7", "8"];
const poshakNames = [
    "Pearl Floral Poshak",
    "Patchwork Poshak",
    "Silver Floral Poshak",
    "Emerald Green Poshak",
    "Pearl White Poshak",
    "Vibrant Peacock Poshak",
    "Royal Silver Poshak",
    "Floral Bunch Poshak",
    "Red Peacock Poshak",
    "Green Dangling Poshak",
    "Colourful Peacock Poshak",
    "Lime Green Poshak",
    "Yellow Floral Poshak",
    "Pink Peacock Poshak",
    "White Rose Poshak",
    "Golden Yellow Poshak",
    "Blue Floral Poshak",
    "Ivory Silver Poshak",
    "Teal Peacock Poshak",
    "Red Floral Poshak",
    "Pink Rose Poshak",
    "Green Gold Poshak",
    "Golden Hanging Poshak",
    "Green Peacock Poshak",
    "Orange Poshak",
    "Yellow Poshak",
    "Green Sequin Poshak",
    "Red Floral Poshak",
    "Maroon Floral Poshak",
    "Sky Blue Poshak",
    "Green Poshak",
    "Pink Poshak",
    "Pink Floral Poshak",
    "Blue Floral Poshak",
    "Coral Poshak"
];

const shringarNames = [
    "Peacock Stone Shringar",
    "Designer Necklace Collection",
    "Red Green Pearl Necklace",
    "Blue Stone Necklace Set",
    "Silver Stone Shringar Set",
    "Kundan Choker Collection",
    "Peacock Colour Shringar",
    "Kundan Mini Pendant Set",
    "Evil Eye Shringar Set",
    "Ruby Stone Necklace Set",
    "Golden Stone Necklace Set",
    "Green Stone Pendant Set",
    "Crystal Pearl Necklace Set",
    "Classic Green Stone Set"
];

const WINTER_SIZES = ["3", "4", "5", "6", "7", "8"];
const winterItems = [
    { source: 1, name: "Red Rose Winter Poshak" },
    { source: 2, name: "Yellow Floral Winter Poshak" },
    { source: 3, name: "Turquoise Winter Poshak" },
    { source: 4, name: "Pink Peacock Winter Poshak" },
    { source: 5, name: "Navy Blue Winter Poshak" },
    { source: 6, name: "Maroon Winter Poshak" },
    { source: 7, name: "Pink Lotus Winter Poshak" },
    { source: 8, name: "Yellow Lotus Winter Poshak" },
    { source: 9, name: "Orange Floral Winter Poshak" },
    { source: 10, name: "Pink Pearl Winter Poshak" },
    { source: 11, name: "Golden Floral Winter Poshak" },
    { source: 12, name: "Rose Pink Winter Poshak" },
    { source: 13, name: "Deep Maroon Winter Poshak" },
    { source: 14, name: "Peach Floral Winter Poshak" },
    { source: 15, name: "Yellow Peacock Winter Poshak" },
    { source: 16, name: "Blue Floral Winter Poshak" },
    { source: 19, name: "Brown Peacock Winter Poshak" },
    { source: 20, name: "Red Printed Winter Set" },
    { source: 21, name: "Green Print Winter Set", price: 300 },
    { source: 22, name: "Colourful Floral Winter Set", price: 300 },
    { source: 23, name: "Cream Floral Winter Set", price: 300 },
    { source: 24, name: "Green Embroidered Winter Set" },
    { source: 33, name: "Coral Floral Winter Poshak" }
];

const poshakProducts = Array.from({ length: 35 }, (_, index) => {
    const number = index + 1;
    return {
        id: `poshak-${String(number).padStart(2, "0")}`,
        name: poshakNames[index],
        category: "poshak",
        categoryLabel: "Handcrafted poshak",
        price: 1499,
        size: "Sizes 2–8 available",
        sizes: DRESS_SIZES,
        sizeLabel: "Dress size",
        badge: number <= 8 ? "NEW ARRIVAL" : "HANDMADE",
        image: `IMAGES/poshak-${String(number).padStart(2, "0")}.jpeg`,
        alt: `${poshakNames[index]} for Laddu Gopal`
    };
});

const shringarProducts = Array.from({ length: 14 }, (_, index) => {
    const number = index + 1;
    return {
        id: `shringar-${String(number).padStart(2, "0")}`,
        name: shringarNames[index],
        category: "shringar",
        categoryLabel: "Shringar",
        price: 1199,
        size: "Made to order",
        badge: "ARTISAN MADE",
        image: `IMAGES/shringar-${String(number).padStart(2, "0")}.jpeg`,
        alt: `${shringarNames[index]} for Laddu Gopal`
    };
});

const mukutSet = {
    id: "mukut-set",
    name: "Mukut Set of 4",
    category: "shringar",
    categoryLabel: "Shringar",
    price: 200,
    size: "Sizes 3–6 available",
    sizes: ["3", "4", "5", "6"],
    sizePrices: { "3": 200, "4": 200, "5": 300, "6": 300 },
    sizeLabel: "Mukut size",
    badge: "SET OF 4",
    image: "IMAGES/mukut set of 4.jpeg",
    alt: "Set of four handcrafted gold mukuts"
};

const lotusMala = {
    id: "lotus-mala",
    name: "Lotus Mala",
    category: "shringar",
    categoryLabel: "Shringar",
    price: 50,
    size: "Sizes 2–6 available",
    sizes: ["2", "3", "4", "5", "6"],
    sizeLabel: "Mala size",
    badge: "LOTUS DESIGN",
    image: "IMAGES/lotus-mala.jpeg",
    alt: "Pink, green and gold lotus beaded mala"
};

const winterProducts = winterItems.map((item, index) => ({
    id: `winter-${String(item.source).padStart(2, "0")}`,
    name: item.name,
    category: "winter",
    categoryLabel: "Winter collection",
    price: item.price ?? (1600 + (index % 3) * 100),
    size: "Sizes 3–8 available",
    sizes: WINTER_SIZES,
    sizeLabel: "Dress size",
    badge: "WINTER COLLECTION",
    image: `IMAGES/winter-${String(item.source).padStart(2, "0")}.jpeg`,
    alt: `${item.name} for Laddu Gopal`
}));

const products = [...poshakProducts, ...shringarProducts, mukutSet, lotusMala, ...winterProducts];

const productGrid = document.querySelector("#product-grid");
const searchInput = document.querySelector("#product-search");
const searchStatus = document.querySelector(".search-status");
const emptySearch = document.querySelector(".empty-search");
const cartDrawer = document.querySelector(".cart-drawer");
const drawerBackdrop = document.querySelector(".drawer-backdrop");
const cartItems = document.querySelector(".cart-items");
const cartEmpty = document.querySelector(".cart-empty");
const cartFooter = document.querySelector(".cart-footer");
const cartCount = document.querySelector(".cart-count");
const drawerCount = document.querySelector(".drawer-count");
const addFeedbackTimeouts = new WeakMap();
const addFeedbackLabels = new WeakMap();
let activeFilter = "all";
let cart = loadCart();

function loadCart() {
    try {
        const savedCart = JSON.parse(localStorage.getItem("radheCollectionCart") || "[]");
        return Array.isArray(savedCart) ? savedCart
            .filter((item) => products.some((product) => product.id === item.id) && Number.isInteger(item.quantity) && item.quantity > 0)
            .map((item) => {
                const product = products.find((entry) => entry.id === item.id);
                const size = product.sizes && product.sizes.includes(String(item.size)) ? String(item.size) : "";
                return { id: item.id, quantity: item.quantity, size };
            }) : [];
    } catch (error) {
        console.warn("Could not restore the saved shopping bag.", error);
        return [];
    }
}

function saveCart() {
    try {
        localStorage.setItem("radheCollectionCart", JSON.stringify(cart));
    } catch (error) {
        console.warn("Could not save the shopping bag in this browser.", error);
    }
}

function formatPrice(price) {
    return `₹${price.toLocaleString("en-IN")}`;
}

function getProductPrice(product, size = "") {
    if (product.sizePrices && size) return product.sizePrices[String(size)] ?? product.price;
    return product.price;
}

function formatProductPrice(product) {
    if (product.sizePrices) {
        const prices = [...new Set(Object.values(product.sizePrices))];
        if (prices.length === 1) return formatPrice(prices[0]);
        return `${formatPrice(Math.min(...prices))}–${formatPrice(Math.max(...prices))}`;
    }
    return formatPrice(product.price);
}

function cartItemKey(item) {
    return `${item.id}-${item.size || "pending"}`;
}

function renderProducts() {
    if (!productGrid) return;
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    const filteredProducts = products.filter((product) => {
        const matchesCategory = activeFilter === "all" || product.category === activeFilter;
        const matchesSearch = `${product.name} ${product.categoryLabel} ${product.size}`.toLowerCase().includes(query);
        return matchesCategory && matchesSearch;
    });
    const limit = Number(productGrid.dataset.limit) || filteredProducts.length;
    const visibleProducts = filteredProducts.slice(0, limit);

    productGrid.innerHTML = visibleProducts.map((product) => `
        <article class="product-card">
            <div class="product-image-wrap">
                <img src="${product.image}" alt="${product.alt}" loading="lazy">
                <span class="product-badge">${product.badge}</span>
                <button class="quick-add" type="button" data-add="${product.id}">ADD TO BAG &nbsp; +</button>
            </div>
            <div class="product-info">
                <p class="product-category">${product.categoryLabel}</p>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-meta"><span class="product-price">${formatProductPrice(product)}</span><span class="product-size">${product.size}</span></div>
                ${product.sizes ? `
                    <label class="product-size-picker">
                        <span>Choose ${product.sizeLabel}</span>
                        <select data-size-for="${product.id}" required aria-label="Choose ${product.sizeLabel} for ${product.name}">
                            <option value="" selected disabled>Select size</option>
                            ${product.sizes.map((size) => `<option value="${size}">${size}</option>`).join("")}
                        </select>
                    </label>
                ` : ""}
            </div>
        </article>
    `).join("");
    if (emptySearch) emptySearch.hidden = visibleProducts.length !== 0;
    if (searchStatus) {
        const resultCount = filteredProducts.length;
        searchStatus.textContent = query ? `${resultCount} creation${resultCount === 1 ? "" : "s"} found` : "";
    }
}

function renderCart() {
    if (!cartDrawer) return;
    const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
    const total = cart.reduce((sum, item) => {
        const product = products.find((entry) => entry.id === item.id);
        return sum + (product ? getProductPrice(product, item.size) * item.quantity : 0);
    }, 0);

    cartCount.textContent = itemCount;
    drawerCount.textContent = `(${itemCount})`;
    cartEmpty.hidden = cart.length > 0;
    cartFooter.hidden = cart.length === 0;
    cartItems.innerHTML = cart.map((item) => {
        const product = products.find((entry) => entry.id === item.id);
        if (!product) return "";
        return `
            <article class="cart-line">
                <img src="${product.image}" alt="">
                <div>
                    <h3>${product.name}</h3>
                    <p class="cart-line-price">${formatPrice(getProductPrice(product, item.size))}</p>
                    ${product.sizes ? `
                        <label class="cart-size-picker">
                            <span>${product.sizeLabel}</span>
                            <select data-cart-size="${cartItemKey(item)}" required aria-label="Choose ${product.sizeLabel} for ${product.name}">
                                <option value="" ${item.size ? "" : "selected"} disabled>Select size</option>
                                ${product.sizes.map((size) => `<option value="${size}" ${item.size === size ? "selected" : ""}>${size}</option>`).join("")}
                            </select>
                        </label>
                    ` : ""}
                    <div class="quantity-control" aria-label="Quantity for ${product.name}${item.size ? `, size ${item.size}` : ""}">
                        <button type="button" data-quantity="${cartItemKey(item)}" data-change="-1" aria-label="Remove one ${product.name}">−</button>
                        <span>${item.quantity}</span>
                        <button type="button" data-quantity="${cartItemKey(item)}" data-change="1" aria-label="Add one ${product.name}">+</button>
                    </div>
                </div>
                <button class="cart-remove" type="button" data-remove="${cartItemKey(item)}" aria-label="Remove ${product.name}${item.size ? `, size ${item.size}` : ""}">×</button>
            </article>
        `;
    }).join("");
    document.querySelector(".cart-total strong").textContent = formatPrice(total);
    saveCart();
}

function addToCart(productId, size = "") {
    const product = products.find((item) => item.id === productId);
    if (!product) return false;
    const selectedSize = product.sizes ? String(size) : "";
    if (product.sizes && !product.sizes.includes(selectedSize)) return false;
    const key = `${productId}-${selectedSize || "pending"}`;
    const existingItem = cart.find((item) => cartItemKey(item) === key);
    if (existingItem) existingItem.quantity += 1;
    else cart.push({ id: productId, quantity: 1, size: selectedSize });
    renderCart();
    return true;
}

function showAddedFeedback(button) {
    if (!addFeedbackLabels.has(button)) addFeedbackLabels.set(button, button.textContent);
    button.textContent = "ADDED TO BAG ✓";
    button.classList.add("is-added");
    window.clearTimeout(addFeedbackTimeouts.get(button));
    addFeedbackTimeouts.set(button, window.setTimeout(() => {
        button.textContent = addFeedbackLabels.get(button);
        button.classList.remove("is-added");
        addFeedbackTimeouts.delete(button);
    }, 1400));

    cartCount.classList.remove("is-bumping");
    void cartCount.offsetWidth;
    cartCount.classList.add("is-bumping");
}

function openCart() {
    cartDrawer.classList.add("is-open");
    cartDrawer.setAttribute("aria-hidden", "false");
    drawerBackdrop.hidden = false;
    document.body.classList.add("drawer-open");
    requestAnimationFrame(() => drawerBackdrop.classList.add("is-visible"));
    document.querySelector(".drawer-close").focus();
}

function closeCart() {
    cartDrawer.classList.remove("is-open");
    cartDrawer.setAttribute("aria-hidden", "true");
    drawerBackdrop.classList.remove("is-visible");
    document.body.classList.remove("drawer-open");
    window.setTimeout(() => {
        if (!cartDrawer.classList.contains("is-open")) drawerBackdrop.hidden = true;
    }, 250);
}

function sendWhatsAppOrder() {
    if (cart.length === 0) return;
    const unselectedSize = cartItems.querySelector("[data-cart-size]:invalid");
    if (unselectedSize) {
        unselectedSize.reportValidity();
        return;
    }
    const lines = cart.map((item) => {
        const product = products.find((entry) => entry.id === item.id);
        const selectedSize = item.size ? ` (Size ${item.size})` : "";
        return `${product.name}${selectedSize} x ${item.quantity} — ${formatPrice(getProductPrice(product, item.size) * item.quantity)}`;
    });
    const total = cart.reduce((sum, item) => {
        const product = products.find((entry) => entry.id === item.id);
        return sum + getProductPrice(product, item.size) * item.quantity;
    }, 0);
    const message = [
        "Namaste Radhe Collection! I would like to place an order:",
        "",
        ...lines,
        "",
        `Estimated subtotal: ${formatPrice(total)}`,
        "",
        "Please confirm availability, sizing and delivery details. Thank you!"
    ].join("\n");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
}

function setupCarousel() {
    const carousel = document.querySelector(".store-carousel");
    if (!carousel) return;
    const slides = Array.from(carousel.querySelectorAll("[data-slide]"));
    const dots = Array.from(carousel.querySelectorAll(".carousel-dots button"));
    let activeSlide = 0;
    let timer;

    function showSlide(index) {
        activeSlide = (index + slides.length) % slides.length;
        slides.forEach((slide, slideIndex) => {
            const isActive = slideIndex === activeSlide;
            slide.classList.toggle("is-active", isActive);
            slide.setAttribute("aria-hidden", String(!isActive));
        });
        dots.forEach((dot, dotIndex) => {
            const isActive = dotIndex === activeSlide;
            dot.classList.toggle("is-active", isActive);
            dot.setAttribute("aria-current", String(isActive));
        });
    }

    function startAutoplay() {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        window.clearInterval(timer);
        timer = window.setInterval(() => showSlide(activeSlide + 1), 5500);
    }

    carousel.querySelector(".carousel-previous").addEventListener("click", () => {
        showSlide(activeSlide - 1);
        startAutoplay();
    });
    carousel.querySelector(".carousel-next").addEventListener("click", () => {
        showSlide(activeSlide + 1);
        startAutoplay();
    });
    dots.forEach((dot, index) => dot.addEventListener("click", () => {
        showSlide(index);
        startAutoplay();
    }));
    carousel.addEventListener("pointerenter", () => window.clearInterval(timer));
    carousel.addEventListener("pointerleave", startAutoplay);
    showSlide(0);
    startAutoplay();
}

if (productGrid) {
    const params = new URLSearchParams(window.location.search);
    const category = params.get("category");
    if (["poshak", "shringar", "winter"].includes(category)) activeFilter = category;
    if (searchInput && params.has("q")) searchInput.value = params.get("q");
    const title = document.querySelector("[data-shop-title]");
    if (title && activeFilter !== "all") {
        const categoryName = activeFilter.charAt(0).toUpperCase() + activeFilter.slice(1);
        title.innerHTML = `${categoryName} <em>collection</em>`;
    }
    document.querySelectorAll("[data-filter]").forEach((filterLink) => {
        filterLink.classList.toggle("is-active", filterLink.dataset.filter === activeFilter);
    });
    renderProducts();
    if (searchInput) searchInput.addEventListener("input", renderProducts);
    productGrid.addEventListener("click", (event) => {
        const addButton = event.target.closest("[data-add]");
        if (!addButton) return;
        const sizeSelector = addButton.closest(".product-card").querySelector("[data-size-for]");
        if (sizeSelector && !sizeSelector.reportValidity()) return;
        if (addToCart(addButton.dataset.add, sizeSelector ? sizeSelector.value : "")) {
            showAddedFeedback(addButton);
        }
    });
}

document.querySelector(".cart-trigger").addEventListener("click", openCart);
document.querySelector(".drawer-close").addEventListener("click", closeCart);
drawerBackdrop.addEventListener("click", closeCart);
document.querySelector(".continue-shopping").addEventListener("click", () => {
    closeCart();
    if (document.querySelector("#shop")) document.querySelector("#shop").scrollIntoView({ behavior: "smooth" });
    else window.location.href = "shop.html";
});
document.querySelector(".whatsapp-checkout").addEventListener("click", sendWhatsAppOrder);

cartItems.addEventListener("click", (event) => {
    const removeButton = event.target.closest("[data-remove]");
    const quantityButton = event.target.closest("[data-quantity]");
    if (removeButton) {
        cart = cart.filter((item) => cartItemKey(item) !== removeButton.dataset.remove);
    } else if (quantityButton) {
        const item = cart.find((entry) => cartItemKey(entry) === quantityButton.dataset.quantity);
        if (item) item.quantity += Number(quantityButton.dataset.change);
        cart = cart.filter((entry) => entry.quantity > 0);
    } else {
        return;
    }
    renderCart();
});

cartItems.addEventListener("change", (event) => {
    const sizeSelector = event.target.closest("[data-cart-size]");
    if (!sizeSelector) return;
    const item = cart.find((entry) => cartItemKey(entry) === sizeSelector.dataset.cartSize);
    if (!item) return;
    const existingItem = cart.find((entry) => entry !== item && entry.id === item.id && entry.size === sizeSelector.value);
    if (existingItem) {
        existingItem.quantity += item.quantity;
        cart = cart.filter((entry) => entry !== item);
    } else {
        item.size = sizeSelector.value;
    }
    renderCart();
});

document.querySelector(".menu-toggle").addEventListener("click", (event) => {
    const menu = document.querySelector(".main-nav");
    const isOpen = menu.classList.toggle("is-open");
    event.currentTarget.setAttribute("aria-expanded", String(isOpen));
    event.currentTarget.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

document.querySelectorAll(".main-nav a").forEach((link) => {
    link.addEventListener("click", () => {
        document.querySelector(".main-nav").classList.remove("is-open");
        document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
        document.querySelector(".menu-toggle").setAttribute("aria-label", "Open navigation");
    });
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && cartDrawer.classList.contains("is-open")) closeCart();
});

renderCart();
setupCarousel();

const welcomeSplash = document.querySelector(".welcome-splash");
if (welcomeSplash) {
    function dismissWelcomeSplash() {
        if (welcomeSplash.classList.contains("is-leaving")) return;
        document.removeEventListener("keydown", handleWelcomeKeydown);
        welcomeSplash.removeEventListener("wheel", handleWelcomeWheel);
        welcomeSplash.removeEventListener("touchstart", handleWelcomeTouchStart);
        welcomeSplash.removeEventListener("touchend", handleWelcomeTouchEnd);
        welcomeSplash.classList.add("is-leaving");
        window.setTimeout(() => {
            welcomeSplash.remove();
            document.body.classList.remove("welcome-active");
            document.querySelector(".brand").focus();
        }, 1200);
    }

    function handleWelcomeKeydown(event) {
        if (event.key === "Escape" || ["ArrowDown", "PageDown", " "].includes(event.key)) {
            event.preventDefault();
            dismissWelcomeSplash();
            return;
        }
        if (event.key === "Tab") {
            event.preventDefault();
        }
    }

    function handleWelcomeWheel(event) {
        event.preventDefault();
        if (event.deltaY > 0) dismissWelcomeSplash();
    }

    let touchStartY = 0;
    function handleWelcomeTouchStart(event) {
        touchStartY = event.changedTouches[0].clientY;
    }

    function handleWelcomeTouchEnd(event) {
        const touchEndY = event.changedTouches[0].clientY;
        if (touchStartY - touchEndY > 30) dismissWelcomeSplash();
    }

    document.body.classList.add("welcome-active");
    welcomeSplash.addEventListener("wheel", handleWelcomeWheel, { passive: false });
    welcomeSplash.addEventListener("touchstart", handleWelcomeTouchStart, { passive: true });
    welcomeSplash.addEventListener("touchend", handleWelcomeTouchEnd, { passive: true });
    document.addEventListener("keydown", handleWelcomeKeydown);
    welcomeSplash.focus();
}
