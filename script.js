const images = [
  "img/camaro-front.png",
  "img/camaro-45.png",
  "img/camaro-side.png",
  "img/camaro-bac.png"
];


let heroIndex = 0;
const car = document.getElementById("car");

if (car) {
  setInterval(() => {
    heroIndex = (heroIndex + 1) % images.length;

    car.style.opacity = 0;

    setTimeout(() => {
      car.src = images[heroIndex];
      car.style.opacity = 1;
    }, 200);

  }, 500); 
}



let carouselIndex = 0;

const track = document.getElementById("track");
const slides = document.querySelectorAll(".slide");

function updateCarousel() {
  const track = document.getElementById("track");

  track.style.transform = `translateX(-${carouselIndex * 100}%)`;

  slides.forEach((slide, i) => {
    const img = slide.querySelector("img");

    slide.classList.remove("active");

    if (i === carouselIndex) {
      slide.classList.add("active");

      img.style.transition = "none";
      img.offsetHeight; // fuerza repaint
      img.style.transition = "all 0.6s ease";
    }
  });
}
function autoSlide() {
  carouselIndex = (carouselIndex + 1) % slides.length;
  updateCarousel();
}
function autoSlide() {
  carouselIndex++;

  track.style.transition = "transform 0.8s ease";
  updateCarousel();

  
  if (carouselIndex >= slides.length) {
    setTimeout(() => {
      track.style.transition = "none";
      carouselIndex = 0;
      updateCarousel();
    }, 800);
  }
}
updateCarousel();
setInterval(autoSlide, 3000);

const toggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");

toggle.addEventListener("click", () => {
  menu.classList.toggle("active");
});