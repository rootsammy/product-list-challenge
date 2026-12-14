
const addToCartBtn = document.getElementById("addToCart");
let decrementBtn = document.getElementById("decrementBtn");
let incrementBtn = document.getElementById("incrementBtn");
let qty = document.getElementById("itemQty");


// FUNCTIONS
// 1. Function to change add to cart button to number input
function changeAddToCart() {
    addToCartBtn.style.display = "none";
}

// 2. Function to increment
function increment() {
    qty.textContent = Number(qty.textContent) + 1;
}

// 3. Function to decrement
function decrement() {
    qty.textContent = Number(qty.textContent) - 1;
}

// ===========================================================================
// FUNCTION CALLS
// ===========================================================================
addToCartBtn.addEventListener('click', changeAddToCart);

decrementBtn.addEventListener('click', decrement);

incrementBtn.addEventListener('click', increment);