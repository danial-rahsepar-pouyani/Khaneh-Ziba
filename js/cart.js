const STORAGE_KEY = "khanehZibaCart";

let cart = [];

try {
    cart = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(cart)) cart = [];
} catch {
    cart = [];
}

function saveCart() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

function formatPrice(price) {
    return new Intl.NumberFormat("fa-IR").format(price) + " تومان";
}

function renderCart() {
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    if (!cartItems || !cartTotal) return;

    cartItems.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML =
            '<div class="empty-message">سبد خرید شما خالی است.</div>';

        cartTotal.textContent = formatPrice(0);
        return;
    }

    cart.forEach(product => {
        total += product.price * product.quantity;

        const item = document.createElement("article");
        item.className = "cart-item";

        const details = document.createElement("div");

        const title = document.createElement("h3");
        title.textContent = product.name;

        const price = document.createElement("p");
        price.textContent = formatPrice(
            product.price * product.quantity
        );

        details.append(title, price);

        const controls = document.createElement("div");
        controls.className = "quantity-controls";

        const decrease = document.createElement("button");
        decrease.textContent = "−";
        decrease.setAttribute("aria-label", "کاهش تعداد");

        const quantity = document.createElement("span");
        quantity.textContent = new Intl.NumberFormat("fa-IR")
            .format(product.quantity);

        const increase = document.createElement("button");
        increase.textContent = "+";
        increase.setAttribute("aria-label", "افزایش تعداد");

        decrease.addEventListener("click", () =>
            changeQuantity(product.id, -1)
        );

        increase.addEventListener("click", () =>
            changeQuantity(product.id, 1)
        );

        controls.append(decrease, quantity, increase);

        const remove = document.createElement("button");
        remove.className = "remove-button";
        remove.textContent = "حذف محصول";

        remove.addEventListener("click", () =>
            removeProduct(product.id)
        );

        item.append(details, controls, remove);
        cartItems.appendChild(item);
    });

    cartTotal.textContent = formatPrice(total);
}

function changeQuantity(id, amount) {
    const product = cart.find(item => item.id === id);

    if (!product) return;

    product.quantity += amount;

    if (product.quantity <= 0) {
        cart = cart.filter(item => item.id !== id);
    }

    saveCart();
    renderCart();
}

function removeProduct(id) {
    cart = cart.filter(item => item.id !== id);

    saveCart();
    renderCart();
}

function addProduct(product) {
    if (
        !product.id ||
        !product.name ||
        !Number.isSafeInteger(product.price) ||
        product.price < 0
    ) return;

    const existing = cart.find(item => item.id === product.id);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }

    saveCart();
    alert("محصول به سبد خرید اضافه شد.");
}

document.addEventListener("click", event => {
    const button = event.target.closest(".add-to-cart");

    if (!button) return;

    addProduct({
        id: button.dataset.id,
        name: button.dataset.name,
        price: Number(button.dataset.price)
    });
});

document.addEventListener("DOMContentLoaded", renderCart);