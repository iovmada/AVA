const gallery = document.querySelector('.kitchen-gallery');
const viewer = gallery.querySelector('dialog');
const photos = [...gallery.querySelectorAll('.gallery-grid a')];
const image = viewer.querySelector('img');
const count = viewer.querySelector('[aria-live]');
let current = 0;

function show(index) {
  current = (index + photos.length) % photos.length;
  image.src = photos[current].href;
  image.alt = photos[current].querySelector('img').alt;
  count.textContent = `${current + 1} / ${photos.length}`;
}

if (viewer.showModal) {
  photos.forEach((photo, index) => {
    photo.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      show(index);
      viewer.showModal();
    });
  });
  for (const button of viewer.querySelectorAll('[data-step]')) {
    button.addEventListener('click', () => show(current + Number(button.dataset.step)));
  }
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer || event.target.closest('[data-close]')) viewer.close();
  });
}
