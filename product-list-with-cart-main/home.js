//----------------SETTING VARIABLES----------------//
var slideContainer = document.querySelector('.slide-container');
var slideImgContainer = document.querySelector('.slide-img-container');
var prevButton = document.querySelector('.prev-button');
var nextButton = document.querySelector('.next-button');
let productImgArray = ["assets/images/image-waffle-mobile.jpg",
    "assets/images/image-tiramisu-mobile.jpg",
    "assets/images/image-panna-cotta-mobile.jpg",
    "assets/images/image-meringue-mobile.jpg",
    "assets/images/image-macaron-mobile.jpg",
    "assets/images/image-creme-brulee-mobile.jpg",
    "assets/images/image-cake-mobile.jpg",
    "assets/images/image-brownie-mobile.jpg",
    "assets/images/image-baklava-mobile.jpg" ]
let productNameArray = ["Waffle with Berries","Classic Tiramisu","Vanilla Panna Cotta",
    "Lemon Meringue Pie","Macaron Mix of Five","Vanilla Bean Creme Brulee","Red Velvet Cake",
    "Salted Caramel Brownie","Pistachio Baklava" ]
var currentImg = 0;

//----------------CAROUSEL----------------//
function displaySlideImg() {
    slideImgContainer.innerHTML = `
        <div class="img-container">
            <img src="${productImgArray[currentImg]}" alt="${productNameArray[currentImg]}">
        </div>
        <div class="caption-container" style="color:white">${productNameArray[currentImg]}</div>
    `;
}

function changeSlide() {
    slideImgContainer.classList.add('fade-out');
    setTimeout(() => {
        displaySlideImg();
        slideImgContainer.classList.remove('fade-out');
    }, 400); //matches fade-out time in CSS of 0.4s/400ms
}

//buttons
prevButton.addEventListener('click', () => {
    currentImg = (currentImg - 1 + productImgArray.length) % productImgArray.length;
    changeSlide(currentImg);
});

nextButton.addEventListener('click', () => {
    currentImg = (currentImg + 1) % productImgArray.length;
    changeSlide(currentImg);
});

//----------------RUN METHODS----------------//
displaySlideImg();