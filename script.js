

let decrementBtn = document.getElementById("decrementBtn");
let incrementBtn = document.getElementById("incrementBtn");
let qty = document.getElementById("itemQty");
let cardDiv = document.querySelector(".cards-section");
let cartFilled = document.querySelector(".unempty-cart");
let cartEmpty = document.querySelector(".empty-cart");
let cartContent = document.getElementById("cartDetails");
let totalPrice = document.querySelector(".total-price");
let totalOrder = 0;

let products = [
    {
        id: 0,
        imgUrl: "./assets/images/image-waffle-desktop.jpg",
        subTitle: "Waffle",
        cardTitle: "Waffle with Berries",
        price: 6.50,
        qty: 0,
    },
    {
        id: 1,
        imgUrl: "./assets/images/image-creme-brulee-desktop.jpg",
        subTitle: "Crème Brûlée",
        cardTitle: "Vanilla Bean Crème Brûlée",
        price: 7.00,
        qty: 0,
    },
    {
        id: 2,
        imgUrl: "./assets/images/image-macaron-desktop.jpg",
        subTitle: "Macaron",
        cardTitle: "Macaron Mix of Five",
        price: 8.00,
        qty: 0,
    },
    {
        id: 3,
        imgUrl: "./assets/images/image-tiramisu-desktop.jpg",
        subTitle: "Tiramisu",
        cardTitle: "Classic Tiramisu",
        price: 5.50,
        qty: 0,
    },
    {
        id: 4,
        imgUrl: "./assets/images/image-baklava-desktop.jpg",
        subTitle: "Baklava",
        cardTitle: "Pistachio Baklava",
        price: 4.00,
        qty: 0,
    },
    {
        id: 5,
        imgUrl: "../assets/images/image-meringue-desktop.jpg",
        subTitle: "Pie",
        cardTitle: "Lemon Meringue Pie",
        price: 5.00,
        qty: 0,
    },
    {
        id: 6,
        imgUrl: "./assets/images/image-cake-desktop.jpg",
        subTitle: "Cake",
        cardTitle: "Red Velvet Cake",
        price: 4.50,
        qty: 0,
    },
    {
        id: 7,
        imgUrl: "./assets/images/image-brownie-desktop.jpg",
        subTitle: "Brownie",
        cardTitle: "Salted Caramel Brownie",
        price: 5.50,
        qty: 0,
    },
    {
        id: 8,
        imgUrl: "./assets/images/image-panna-cotta-desktop.jpg",
        subTitle: "Panna Cotta",
        cardTitle: "Vanilla Panna Cotta",
        price: 6.50,
        qty: 0,
    },
];

let cartItems = [];

// Append to div
products.forEach((prod) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `<img src="${prod.imgUrl}" alt="${prod.subTitle}">
          <p class="sub-title">${prod.subTitle}</p>
          <p class="card-title">${prod.cardTitle}</p>
          <p class="price">$${(prod.price).toFixed(2)}</p>
          <button class="addToCartInput">
            <span class="decrementBtn"><img src="./assets/images/icon-decrement-quantity.svg" alt="decrement"></span>
            <span class="itemQty">${prod.qty}</span>
            <span class="incrementBtn"><img src="./assets/images/icon-increment-quantity.svg" alt="increment"></span>
          </button>
          <button class="addToCart"><i class="fa-solid fa-cart-shopping"></i> Add to Cart </button>
        `;
                  

        const addToCartBtn = card.querySelector(".addToCart");
        const addToCartInput = card.querySelector(".addToCartInput");
        const incrementBtn = card.querySelector(".incrementBtn");
        const decrementBtn = card.querySelector(".decrementBtn");

        

        addToCartBtn.addEventListener("click", function() {
            this.style.display = "none";
            prod.qty += 1;
            addToCartInput.style.display = "flex";
            cartContent.style.display = "flex";
            document.querySelector(".empty-cart").style.display = "none";
            card.querySelector(".itemQty").textContent = prod.qty;

            let products = {
                id: prod.id,
                imgUrl: prod.imgUrl,
                subTitle: prod.subTitle,
                cartTitle: prod.cardTitle,
                price: prod.price,
                qty: prod.qty,
            }

            cartItems.push(products);
            // console.log(cartItems);
            localStorage.setItem("cart", JSON.stringify(cartItems));
        });

        cartItems = JSON.parse(localStorage.getItem("cart")) || [];
        console.log(cartItems);

        incrementBtn.addEventListener("click", function() {
            // console.log("Increment", cartItems)
            prod.qty += 1;
            cartItems.find((item) => prod.id === item.id).qty = prod.qty
            card.querySelector(".itemQty").textContent = prod.qty;
        });

        decrementBtn.addEventListener("click", function() {
            // console.log("Increment", cartItems)
            prod.qty -= 1;
            cartItems.find((item) => prod.id === item.id).qty = prod.qty
            card.querySelector(".itemQty").textContent = prod.qty;
        });

        
        cardDiv.appendChild(card);
    
        
    });

    




cartItems.forEach((item) => {
    let cartItem = document.createElement('div');
    cartItem.className = 'item-card';
    cartItem.innerHTML = `<div class="details">
               <div class="wrap">
                 <p class="title">${item.subTitle}</p>
                  <div class="item-card-info">
                   <p class="qty">${item.qty}x</p>
                    <p class="price">@ $${item.price}</p>
                    <p class="tot-price">$${item.price * item.qty}</p>
                   </div>
               </div>
               <div class="x-icon">
                   <img src="./assets/images/icon-remove-item.svg" alt="Remove Item Icon">
               </div>
            </div>`;

            totalOrder += item.price * item.qty;

            
    
            
            if(cartItems.length === 0) {
                cartEmpty.style.display = "flex";
            } else {
                cartFilled.style.display = "flex";
                cartContent.appendChild(cartItem);
            }
            cartFilled.prepend(cartItem);
    
});

totalPrice.textContent = "$" + totalOrder;








// FUNCTIONS

