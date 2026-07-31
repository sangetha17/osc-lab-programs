
let images = [
    "./assets/img2.jpg",
    "./assets/img3.jpg",
    "./assets/img4.jpg",
    "./assets/img5.jpg"
];

let index = 0;

let slide = document.getElementById("slide_show");

let changeimage = () => {
    index++;

    if (index >= images.length) {
        index = 0;
    }

    slide.src = images[index];
};

setInterval(changeimage, 2000);