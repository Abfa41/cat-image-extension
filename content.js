const images = document.querySelectorAll("img");

images.forEach((image, index) => {

    image.src = `https://cataas.com/cat?width=400&height=400&random=${Date.now()}${index}`;

    image.srcset = "";

    image.removeAttribute("srcset");

    image.removeAttribute("sizes");

});