const KEY = "opoCart";

function getCart() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; }
    catch { return []; }
}
const saveCart = cart => localStorage.setItem(KEY, JSON.stringify(cart));
const totalQty = cart => cart.reduce((sum, item) => sum + item.qty, 0);
const total = cart => cart.reduce((sum, item) => sum + item.price * item.qty, 0);

// Product pages: the cart button adds this product
const cartBtn = document.getElementById("cartBtn");
const product = document.querySelector(".product-page");

if (cartBtn && product) {
    const count = cartBtn.querySelector(".cart-count");
    count.textContent = totalQty(getCart());

    cartBtn.addEventListener("click", () => {
        const { productId: id, productName: name, productImage: image } = product.dataset;
        const price = parseFloat(product.querySelector(".real-price").textContent.replace("$", ""));
        const cart = getCart();
        const item = cart.find(i => i.id === id);
        if (item) item.qty++;
        else cart.push({ id, name, image, price, qty: 1 });
        saveCart(cart);

        count.textContent = totalQty(cart);
        cartBtn.classList.remove("animate");
        void cartBtn.offsetWidth;
        cartBtn.classList.add("animate");
        if (!document.querySelector(".view-cart")) {
            cartBtn.insertAdjacentHTML("afterend", '<a class="view-cart" href="cart.html">View cart</a>');
        }
    });
}

// Cart page
const cartList = document.getElementById("cart-list");

function renderCart() {
    const cart = getCart();
    document.getElementById("cart-empty").hidden = cart.length > 0;
    document.getElementById("cart-summary").hidden = cart.length === 0;
    document.getElementById("cart-total").textContent = "$" + total(cart);
    cartList.innerHTML = cart.map(i => `
        <li class="line">
            <img src="${i.image}" alt="">
            <div><h4>${i.name}</h4><span>$${i.price} each</span></div>
            <div class="qty">
                <button data-id="${i.id}" data-step="-1" aria-label="Remove one ${i.name}">−</button>
                <b>${i.qty}</b>
                <button data-id="${i.id}" data-step="1" aria-label="Add one ${i.name}">+</button>
            </div>
            <b>$${i.price * i.qty}</b>
        </li>`).join("");
}

if (cartList) {
    cartList.addEventListener("click", e => {
        const { id, step } = e.target.dataset;
        if (!id) return;
        const cart = getCart();
        cart.find(i => i.id === id).qty += Number(step);
        saveCart(cart.filter(i => i.qty > 0));
        renderCart();
    });
    renderCart();
}

// Checkout page
const orderForm = document.getElementById("order-form");

if (orderForm) {
    const cart = getCart();
    document.getElementById("cart-empty").hidden = cart.length > 0;
    document.getElementById("checkout").hidden = cart.length === 0;
    document.getElementById("order-lines").innerHTML = cart
        .map(i => `<li><span>${i.qty} × ${i.name}</span><b>$${i.price * i.qty}</b></li>`).join("");
    document.getElementById("cart-total").textContent = "$" + total(cart);

    orderForm.addEventListener("submit", e => {
        e.preventDefault();
        // No server yet: send the order from here once you have one
        document.getElementById("order-status").textContent =
            "Your details look good. This store can't receive orders yet, so nothing was sent.";
    });
}
