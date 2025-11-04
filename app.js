
// Minimal, dependency-free enhancements for carrousels and product thumbnails

// Horizontal scroller controls for elements with .carrousel-wrapper
document.querySelectorAll('.carrousel-wrapper').forEach(wrapper => {
  const prev = wrapper.querySelector('.carrousel-prev');
  const next = wrapper.querySelector('.carrousel-next');
  const list = wrapper.querySelector('ul');

  if (!list) return;

  const scrollAmount = () => Math.min(400, list.clientWidth * 0.9);

  if (prev) prev.addEventListener('click', () => list.scrollBy({ left: -scrollAmount(), behavior: 'smooth' }));
  if (next) next.addEventListener('click', () => list.scrollBy({ left:  scrollAmount(), behavior: 'smooth' }));
});

// Product page: thumbnails to main image + arrow buttons
document.querySelectorAll('.productdetail-media').forEach(media => {
  const mainImg = media.querySelector('.main-img');
  const thumbs = media.querySelector('.thumbs');
  const prev = media.querySelector('.thumbs-prev');
  const next = media.querySelector('.thumbs-next');

  if (thumbs && mainImg) {
    thumbs.addEventListener('click', (e) => {
      const t = e.target;
      if (t && t.tagName === 'IMG') {
        mainImg.src = t.src;
        mainImg.alt = t.alt || mainImg.alt;
      }
    });
  }
  if (thumbs && prev) prev.addEventListener('click', () => thumbs.scrollBy({ left: -200, behavior: 'smooth' }));
  if (thumbs && next) next.addEventListener('click', () => thumbs.scrollBy({ left:  200, behavior: 'smooth' }));
});

// Typanimatie voor alle zoekbalken
const searchInputs = document.querySelectorAll('input[type="search"]');
const text = "PlayStation games"; // wat er wordt getypt
let index = 0;

function typeText() {
  searchInputs.forEach(input => {
    input.placeholder = text.substring(0, index + 1);
  });
  index++;
  if (index <= text.length) {
    setTimeout(typeText, 100); // snelheid (ms)
  } else {
    setTimeout(() => {
      index = 0;
      searchInputs.forEach(input => input.placeholder = "");
      typeText();
    }, 2000);
  }
}

typeText();
