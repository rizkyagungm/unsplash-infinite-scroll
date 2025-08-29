"use strict";

const imageContainer = document.getElementById("image-container");
const loader = document.getElementById("loader");

let ready = false;
let imagesLoaded = 0;
let totalImages = 0;
let photoArray = [];

// Unsplash API
const count = 10;
const apiKey = `4euavpaaXpjzAzYNC7dJ_oUU2XrN5IAfdqwO9QGy2D0`;
const apiURL = `https://api.unsplash.com/photos/random?client_id=${apiKey}&count=${count}
`;

//; 3. check if all image were loader
const imageLoaded = function () {
  imagesLoaded++;
  if (imagesLoaded === totalImages) {
    ready = true;
    loader.hidden = true;
  }
};

// Helper fucntion to set Attributes on DOM elements
const setAttributes = function (element, attributes) {
  for (const key in attributes) {
    element.setAttribute(key, attributes[key]);
  }
};

//; 2. create element for link and photos, add to DOM
const displayPhotos = function () {
  imagesLoaded = 0;
  totalImages = photoArray.length;

  //run forEach object in photoArray
  photoArray.forEach((photo) => {
    // create <a> to link to unsplash
    const item = document.createElement("a");
    setAttributes(item, {
      href: photo.links.html,
      target: "_blank",
    });

    // create <img> to photo unsplash
    const img = document.createElement("img");
    setAttributes(img, {
      src: photo.urls.regular,
      alt: photo.alt_description,
      title: photo.alt_description,
    });

    // Event Listener, check when each is finished loading
    img.addEventListener("load", imageLoaded);

    // Put <img> inside <a>, then put inside imageCOntainer El
    item.appendChild(img);
    imageContainer.appendChild(item);
  });
};

//; 1. get photo API unsplash
const getPhotos = async function () {
  try {
    const respone = await fetch(apiURL);
    photoArray = await respone.json();
    displayPhotos();
  } catch (err) {
    console.log(`${err} ${err.message} ☠️`);
  }
};

//; 4. check to see if scrolling near bottom of page, load more photos
window.addEventListener("scroll", () => {
  if (
    window.scrollY + window.innerHeight >= document.body.offsetHeight - 1000 &&
    ready
  ) {
    ready = false;
    getPhotos();
  }
});

// On load
getPhotos();

/* NOTE: Important Note, in pixel value */
// window.scrollY = distance from top of page user has scrolled
// window.innerHeight = total height of browser window
// document.body.offsetHeight = height of everything in the body, including what is not within view (semua hal di body element di html, walaupun tidak terlihat dilayar)
