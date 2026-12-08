
const slides = [
    {
        image: "images/roma.jpg",
        title: "Rome, Italy",
        caption: "A little moment in Rome."
    },
    {
        image: "images/berlin.jpg",
        title: "Berlin, Germany",
        caption: "Somewhere between dreams and reality."
    },
    {
        image: "images/viyana.jpg",
        title: "Vienne, Austria",
        caption: "Lost in the beauty of the city."
    }
];

let currentSlide = 0;

const image = document.getElementById("slide-image");
const title = document.getElementById("slide-title");
const caption = document.getElementById("slide-caption");

function showSlide(index) {
    image.src = slides[index].image;
    title.textContent = slides[index].title;
    caption.textContent = slides[index].caption;
}

document.getElementById("next").addEventListener("click", () => {
    currentSlide++;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    showSlide(currentSlide);
});

document.getElementById("prev").addEventListener("click", () => {
    currentSlide--;

    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }

    showSlide(currentSlide);
});