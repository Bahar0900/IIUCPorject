// 1. Sample Product Data (stored in a simple JavaScript array)
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 45.00,
        category: "Electronics",
        image: "images/headphones.svg"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 75.00,
        category: "Electronics",
        image: "images/smartwatch.svg"
    },
    {
        id: 3,
        name: "Cotton T-Shirt",
        price: 18.00,
        category: "Fashion",
        image: "images/tshirt.svg"
    },
    {
        id: 4,
        name: "Denim Jacket",
        price: 55.00,
        category: "Fashion",
        image: "images/jacket.svg"
    },
    {
        id: 5,
        name: "JavaScript Guide",
        price: 22.00,
        category: "Books",
        image: "images/js-book.svg"
    },
    {
        id: 6,
        name: "HTML & CSS Basics",
        price: 15.00,
        category: "Books",
        image: "images/html-book.svg"
    },
    {
        id: 7,
        name: "Travel Backpack",
        price: 38.00,
        category: "Accessories",
        image: "images/backpack.svg"
    },
    {
        id: 8,
        name: "Classic Sunglasses",
        price: 20.00,
        category: "Accessories",
        image: "images/sunglasses.svg"
    }
];

// 2. Shopping Cart Array (starts empty)
let cart = [];

// 3. Get HTML elements we need to update
const productListEl = document.getElementById("product-list");
const searchInputEl = document.getElementById("search-input");
const categoryFilterEl = document.getElementById("category-filter");
const sortSelectEl = document.getElementById("sort-select");

const cartItemsEl = document.getElementById("cart-items");
const cartBadgeEl = document.getElementById("cart-badge");
const cartTotalItemsEl = document.getElementById("cart-total-items");
const cartSubtotalEl = document.getElementById("cart-subtotal");
const cartTotalEl = document.getElementById("cart-total");

const checkoutSummaryEl = document.getElementById("checkout-summary-items");
const checkoutTotalEl = document.getElementById("checkout-total");
const checkoutFormEl = document.getElementById("checkout-form");
const formErrorEl = document.getElementById("form-error");
const orderConfirmationEl = document.getElementById("order-confirmation");
const themeToggleBtn = document.getElementById("theme-toggle");

// 4. Display a list of products on the page
function displayProducts(items) {
    productListEl.innerHTML = "";

    if (items.length === 0) {
        productListEl.innerHTML = '<p class="empty-message">No products found.</p>';
        return;
    }

    items.forEach(function (product) {
        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div>
                <p class="product-category">${product.category}</p>
                <h3>${product.name}</h3>
                <p class="product-price">$${product.price.toFixed(2)}</p>
            </div>
            <button class="btn btn-primary" onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        `;

        productListEl.appendChild(card);
    });
}

// 5. Filter and Sort products when user searches, selects category, or sorts
function updateProductList() {
    const searchText = searchInputEl.value.toLowerCase().trim();
    const selectedCategory = categoryFilterEl.value;
    const sortOption = sortSelectEl.value;

    // Filter by search text and category
    let filtered = products.filter(function (product) {
        const matchesName = product.name.toLowerCase().includes(searchText);
        const matchesCategory = (selectedCategory === "All") || (product.category === selectedCategory);
        return matchesName && matchesCategory;
    });

    // Sort by price
    if (sortOption === "low-to-high") {
        filtered.sort(function (a, b) {
            return a.price - b.price;
        });
    } else if (sortOption === "high-to-low") {
        filtered.sort(function (a, b) {
            return b.price - a.price;
        });
    }

    displayProducts(filtered);
}

// 6. Add a product to the cart
function addToCart(productId) {
    const product = products.find(function (item) {
        return item.id === productId;
    });

    const existingItem = cart.find(function (item) {
        return item.id === productId;
    });

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }

    renderCart();
}

// 7. Increase or decrease quantity of a cart item
function changeQuantity(productId, change) {
    const item = cart.find(function (cartItem) {
        return cartItem.id === productId;
    });

    if (!item) {
        return;
    }

    item.quantity += change;

    // Remove item if quantity drops to 0 or below
    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }

    renderCart();
}

// 8. Remove a product from the cart
function removeFromCart(productId) {
    cart = cart.filter(function (item) {
        return item.id !== productId;
    });

    renderCart();
}

// 9. Update the Cart section, Navbar badge, and Checkout Order Summary
function renderCart() {
    cartItemsEl.innerHTML = "";
    checkoutSummaryEl.innerHTML = "";

    let totalItems = 0;
    let totalPrice = 0;

    if (cart.length === 0) {
        cartItemsEl.innerHTML = '<p class="empty-message">Your cart is empty.</p>';
        checkoutSummaryEl.innerHTML = '<p class="empty-message">No items in cart.</p>';
    } else {
        cart.forEach(function (item) {
            const itemTotal = item.price * item.quantity;
            totalItems += item.quantity;
            totalPrice += itemTotal;

            // Create cart item row
            const cartRow = document.createElement("div");
            cartRow.className = "cart-item";
            cartRow.innerHTML = `
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>$${item.price.toFixed(2)} each &mdash; Subtotal: $${itemTotal.toFixed(2)}</p>
                </div>
                <div class="quantity-controls">
                    <button class="qty-btn" onclick="changeQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
                    <button class="btn btn-danger" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            `;
            cartItemsEl.appendChild(cartRow);

            // Create checkout summary row
            const summaryRow = document.createElement("div");
            summaryRow.className = "checkout-summary-row";
            summaryRow.innerHTML = `
                <span>${item.name} x ${item.quantity}</span>
                <span>$${itemTotal.toFixed(2)}</span>
            `;
            checkoutSummaryEl.appendChild(summaryRow);
        });
    }

    // Update totals and badge
    cartBadgeEl.textContent = totalItems;
    cartTotalItemsEl.textContent = totalItems;
    cartSubtotalEl.textContent = "$" + totalPrice.toFixed(2);
    cartTotalEl.textContent = "$" + totalPrice.toFixed(2);
    checkoutTotalEl.textContent = "$" + totalPrice.toFixed(2);
}

// 10. Validate Checkout Form and Place Order
checkoutFormEl.addEventListener("submit", function (event) {
    event.preventDefault();

    formErrorEl.textContent = "";
    orderConfirmationEl.classList.add("hidden");

    const fullName = document.getElementById("full-name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const address = document.getElementById("address").value.trim();

    if (cart.length === 0) {
        formErrorEl.textContent = "Please add at least one product to your cart before placing an order.";
        return;
    }

    if (fullName === "" || email === "" || phone === "" || address === "") {
        formErrorEl.textContent = "Please fill in all required fields.";
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        formErrorEl.textContent = "Please enter a valid email address.";
        return;
    }

    // Show confirmation message
    const orderTotal = checkoutTotalEl.textContent;
    orderConfirmationEl.innerHTML = `
        <strong>Order Confirmed!</strong><br>
        Thank you, ${fullName}. Your order (${orderTotal}) will be delivered to: ${address}.
    `;
    orderConfirmationEl.classList.remove("hidden");

    // Reset form and cart
    checkoutFormEl.reset();
    cart = [];
    renderCart();
});

// 11. Toggle Dark / Light Mode
themeToggleBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeToggleBtn.textContent = "Light Mode";
    } else {
        themeToggleBtn.textContent = "Dark Mode";
    }
});

// 12. Listen for Search, Filter, and Sort changes
searchInputEl.addEventListener("input", updateProductList);
categoryFilterEl.addEventListener("change", updateProductList);
sortSelectEl.addEventListener("change", updateProductList);

// 13. Show all products when the page first loads
displayProducts(products);
renderCart();
