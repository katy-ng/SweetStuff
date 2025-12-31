//Important Note: code only works when all products in the catalog have different names

//----------------SETTING VARIABLES----------------//
//two ways of selecting elements: by class name or by query selector
var productContainer = document.getElementsByClassName('product-container');
var catalogContainer = document.querySelector('.catalog-container');

let cartArray = [];
let itemCartCount = [];
var cartContainer = document.querySelector('.cart-item-list-container');

var totalContainer = document.querySelector('.total-container');

//----------------GENERATE PRODUCT CARDS----------------//
//design each product card, accessing data from data.json and CSS classes
function designProductCards(product){
    const card = document.createElement('div');
    card.classList.add("product-container");

    card.innerHTML = `
        <img src="${product.image.desktop}" alt="${product.name}">
        <div class="product-title">${product.name}</div>
        <div class="product-detail-container">
            <div class="product-detail-type">${product.category}</div>
            <div class="product-detail-price">$${product.price}</div>
        </div>
        <div class="product-cart-control product-add-cart-button">
            <img src="./assets/images/icon-add-to-cart.svg">
            Add to Cart
        </div>
    `;


    const cartButton = card.querySelector('.product-add-cart-button');
    cartButton.addEventListener('click', () => {
        //big add to cart button only works when there are no items of this product in cart
        const inCart = cartArray.some(p => p.name === product.name);
        if (!inCart) {
            addProductToCart(product);
            syncAllProductButtons();
        }
    });
    return card;
}
//fetch the data from data.json, and generate product cards using custom function with the fetched data
//run THIS function to actually generate the product cards on the page
async function generateProducts(){
    try{
        const response = await fetch('data.json');
        const products = await response.json();
        renderProductCards(products);  
    } catch (error){
        console.error('Error fetching products:', error);
    }
}
//copies each product card with correct data and adds each card to the catalog grid
function renderProductCards(products){
    catalogContainer.innerHTML=""; //clears existing content in catalog
    products.forEach(product => {
        const card = designProductCards(product);
        catalogContainer.appendChild(card);
    });
}
//updates add to cart button display (if one cart is empty)
function updateButtonDisplay(product, container) {
    let quantity = 0;
    for (let i = 0; i < cartArray.length; i++) {
        if (cartArray[i].name === product.name) {
            quantity = itemCartCount[i];
        }
    }
    container.innerHTML = "";
    if (quantity > 0) {
        container.classList.remove("product-add-cart-button");
        container.classList.add("added-item");

        container.innerHTML = `
            <button class="card-add-cart-button" style="color:white">+</button>
            <div class="cart-item-details-quantity" style="color:white">&nbsp;&nbsp;&nbsp;&nbsp${quantity}&nbsp;&nbsp;&nbsp;&nbsp</div>
            <button class="card-subtract-cart-button" style="color:white">-</button>
        `;

        container.querySelector('.card-add-cart-button')
            .addEventListener('click', (e) => {
                e.stopPropagation(); 
                addProductToCart(product);
                syncAllProductButtons();
            });

        container.querySelector('.card-subtract-cart-button')
            .addEventListener('click', (e) => {
                e.stopPropagation(); 
                subtractProductToCart(product);
                syncAllProductButtons();
            });
    } else {
        container.classList.remove("added-item");
        container.classList.add("product-add-cart-button");

        container.innerHTML = `
            <img src="./assets/images/icon-add-to-cart.svg">
            Add to Cart
        `;
    }
}
function syncAllProductButtons() {
    document.querySelectorAll('.product-container').forEach(card => {
        const name = card.querySelector('.product-title').textContent;
        const product = cartArray.find(p => p.name === name) 
            || { name };
        const control = card.querySelector('.product-cart-control');
        updateButtonDisplay(product, control);
    });
}


//----------------ADD TO CART BUTTON AND CART BEHAVIOR----------------//
//adds product to cart array when "Add to Cart" button is clicked, updates item count in cart and button
function addProductToCart(product){
    for (let i = 0; i < cartArray.length; i++){
        if(cartArray[i].name === product.name){
            itemCartCount[i]++;
            renderCartItems();
            syncAllProductButtons();
            return;
        }
    }
    cartArray.push(product);
    itemCartCount.push(1);
    renderCartItems();
    syncAllProductButtons();
}
function subtractProductToCart(product){
    for (let i = 0; i < cartArray.length; i++){
        if(cartArray[i].name === product.name){
            itemCartCount[i]--;
            if(itemCartCount[i] <= 0){
                cartArray.splice(i, 1);
                itemCartCount.splice(i, 1);
            }
            renderCartItems();
            syncAllProductButtons();
            return;
        }
    }
}
function removeProductToCart(product){
    for (let i = 0; i < cartArray.length; i++){
        if(cartArray[i].name === product.name){
            itemCartCount[i] = 0;
            cartArray.splice(i, 1);
            itemCartCount.splice(i, 1);
            renderCartItems();
            syncAllProductButtons();
            return;
        }
    }
}
//design each cart item card
function designCartItem(product, quantity){
    const cartItem = document.createElement('div');
    cartItem.classList.add("cart-item-container");
    cartItem.innerHTML = `
        <div class="cart-item-title">&nbsp;&nbsp;&nbsp;${product.name}</div>
        <div class="cart-item-details-container">
            <div class="cart-item-details-price">&nbsp;&nbsp;&nbsp;&nbsp;$${product.price * quantity}</div> 
            <button class="cart-add-cart-button">
                <img src="./assets/images/add.svg" alt="Add Item Icon">
            </button>
            <div class="cart-item-details-quantity">${quantity}</div>
            <button class="cart-subtract-cart-button">
                <img src="./assets/images/subtract.svg" alt="Add Item Icon">
            </button> 
        <div class="cart-item-right-container"> 
            <button class="cart-item-remove-button">x</button>
        </div>
    `;
    

    cartItem.querySelector('.cart-add-cart-button').addEventListener('click', () => {
        addProductToCart(product); });
    cartItem.querySelector('.cart-subtract-cart-button').addEventListener('click', () => {
        subtractProductToCart(product); });
    cartItem.querySelector('.cart-item-remove-button').addEventListener('click', () => {
        removeProductToCart(product); });
    return cartItem;
}
//adds each cart item to the cart-container
function renderCartItems(){
    cartContainer.innerHTML=""; //clears existing content in cart
    cartArray.forEach((product, index) => {
        const cartItem = designCartItem(product, itemCartCount[index]);
        const itemBorder = document.createElement('div');
        itemBorder.classList.add("cart-item-border");
        cartContainer.appendChild(cartItem);
        cartContainer.appendChild(itemBorder);
    });
}

//----------------TOTAL IN THE CART----------------//



//----------------RUN THE METHODS----------------//
generateProducts();


