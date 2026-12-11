/* == Nav == */

// Mobile navigation
const btn = document.querySelector('.menu-btn');
const menu = document.querySelector('nav');

btn.addEventListener('click', () => {
    menu.classList.toggle('open');
    btn.classList.toggle('change');
});

/* == Projects == */

// Project Images

const projectImages = [

    // Week 1 Images
    Array.from({ length: 17 }, (_, i) => `images/week1/week1-${i + 1}.jpg`),

    // Week 2 Images
     Array.from({ length: 8 }, (_, i) => `images/week2/week2-${i + 1}.jpg`),

    // Week 3 Images
     Array.from({ length: 7 }, (_, i) => `images/week3/week3-${i + 1}.jpg`),

    // Week 4 Images
     Array.from({ length: 7 }, (_, i) => `images/week4/week4-${i + 1}.jpg`),

    // Week 5 Images
    Array.from({ length: 7 }, (_, i) => `images/week5/week5-${i + 1}.jpg`)

];


// Select Project Images

const projectPreviews = document.querySelectorAll(".project-image");


// Lightbox Variables

let currentProject = 0;
let currentImage = 0;


// Create Lightbox

const lightbox = document.createElement("div");
lightbox.classList.add("lightbox");


// Create Enlarged Image

const enlargedImage = document.createElement("img");
enlargedImage.classList.add("lightbox-image");

enlargedImage.alt = "Enlarged project image";


// Create Close Button

const closeButton = document.createElement("button");

closeButton.textContent = "×";
closeButton.classList.add("close-button");

closeButton.setAttribute("aria-label", "Close gallery");


// Create Previous Button

const previousButton = document.createElement("button");

previousButton.textContent = "❮";
previousButton.classList.add("previous-button");

previousButton.setAttribute("aria-label", "Previous image");


// Create Next Button

const nextButton = document.createElement("button");

nextButton.textContent = "❯";
nextButton.classList.add("next-button");

nextButton.setAttribute("aria-label", "Next image");


// Create Image Counter

const imageCounter = document.createElement("p");

imageCounter.classList.add("image-counter");


// Add Elements to Lightbox

lightbox.appendChild(closeButton);
lightbox.appendChild(previousButton);
lightbox.appendChild(enlargedImage);
lightbox.appendChild(nextButton);
lightbox.appendChild(imageCounter);


// Add Lightbox to Document

document.body.appendChild(lightbox);


// Display Selected Image

function showImage() {

    enlargedImage.src = projectImages[currentProject][currentImage];

    imageCounter.textContent =
        `${currentImage + 1} / ${projectImages[currentProject].length}`;

}


// Open Lightbox

projectPreviews.forEach((preview) => {

    preview.addEventListener("click", () => {

        currentProject = Number(preview.dataset.project);

        currentImage = 0;

        showImage();

        lightbox.classList.add("active");

    });

});


// Next Image

nextButton.addEventListener("click", () => {

    currentImage++;

    if (currentImage >= projectImages[currentProject].length) {

        currentImage = 0;

    }

    showImage();

});


// Previous Image

previousButton.addEventListener("click", () => {

    currentImage--;

    if (currentImage < 0) {

        currentImage = projectImages[currentProject].length - 1;

    }

    showImage();

});


// Close Lightbox

closeButton.addEventListener("click", () => {

    lightbox.classList.remove("active");

});


// Close When Clicking Outside Image

lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {

        lightbox.classList.remove("active");

    }

});


// Close With Escape Key

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        lightbox.classList.remove("active");

    }

});


// Navigate With Keyboard Arrows

document.addEventListener("keydown", (event) => {

    if (!lightbox.classList.contains("active")) {
        return;
    }

    if (event.key === "ArrowRight") {

        nextButton.click();

    }

    if (event.key === "ArrowLeft") {

        previousButton.click();

    }

});
