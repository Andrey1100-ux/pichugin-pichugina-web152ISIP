const sliderContent = document.querySelector('.slider-content');
const slides = document.querySelectorAll('.slide');
const btnPrev = document.querySelector('.btn-prev');
const btnNext = document.querySelector('.btn-next');
let currentSlide = 0;

function goToSlide(n) {
  const width = sliderContent.offsetWidth;
  sliderContent.style.transform = `translateX(-${n * width}px)`;
  currentSlide = n;
}

btnPrev.addEventListener('click', () => {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  goToSlide(currentSlide);
});

btnNext.addEventListener('click', () => {
  currentSlide = (currentSlide + 1) % slides.length;
  goToSlide(currentSlide);
});
