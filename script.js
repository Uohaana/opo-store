

const cartBtn = document.getElementById("cartBtn");
const cartCount = document.querySelector(".cart-count");
let count = 0;

cartBtn.addEventListener("click", () => {
    count++;
    cartCount.textContent = count;
    cartBtn.classList.remove("animate");
    void cartBtn.offsetWidth;
    cartBtn.classList.add("animate");
});




