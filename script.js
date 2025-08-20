var preloader = document.querySelector('.preloader');
var navBar = document.querySelector('.nav');
var offers = document.querySelectorAll('.clients-offer');
var services = document.querySelectorAll('.services-content-item');
var slides = document.querySelectorAll('.slide');

var currentSlide = 0;
var playInterval;

const maxSlides = slides.length - 1;

var goToSlide = function (slide) {
  for (var i = 0; i < slides.length; i++) {
    slides[i].style.transform = `translateX(${100 * (i - slide)}%)`;
  }
};
goToSlide(0);
var previousSlide = function () {
  if (currentSlide === 0) currentSlide = maxSlides;
  else currentSlide--;
  goToSlide(currentSlide);
};
var nextSlide = function () {
  if (currentSlide === maxSlides) currentSlide = 0;
  else currentSlide++;
  goToSlide(currentSlide);
};
setInterval(nextSlide, 1000);

window.addEventListener('load', () => {
  setTimeout(() => {
    preloader.style.transition = 'opacity 300ms';
    preloader.style.opacity = 0;
    setTimeout(() => (preloader.style.display = 'none'), 1000);
  }, 5);
});

window.addEventListener('scroll', () => {
  if (scrollY > 440) {
    navBar.classList.add('fixed-bar');
    offers.forEach((el, i) => {
      el.style.animation = `fadeInUp 1.5s forwards ${i * 0.4}s`;
    });
  } else {
    navBar.classList.remove('fixed-bar');
  }
  if (scrollY > 1980) {
    services.forEach((el, i) => {
      el.style.animation = `fadeInUp 1.5s forwards ${i * 0.4}s`;
    });
  }
});
