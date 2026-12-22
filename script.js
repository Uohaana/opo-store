const moodToggle = document.querySelector('.theme-toggle-div');
const bodyMood = document.body; // Directly selects the <body> tag

if (moodToggle) {
  moodToggle.addEventListener('click', () => {
    bodyMood.classList.toggle('darkmode');
  });
}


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




