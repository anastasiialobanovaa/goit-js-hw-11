import SimpleLightbox from 'simplelightbox';
import 'simplelightbox/dist/simple-lightbox.min.css';

// Селектор галереи (ul.gallery должен быть в HTML)
const galleryContainer = document.querySelector('.gallery');
// Элемент лоадера (убедитесь, что добавили его в HTML, например, <span class="loader"></span>)
const loaderElement = document.querySelector('.loader');

// Инициализация SimpleLightbox
let lightbox = new SimpleLightbox('.gallery a', {
  captionsData: 'alt',
  captionDelay: 250,
});

// Функция для создания разметки одной карточки (ТЗ со Screenshot 2026-06-02 at 20.12.45.jpg)
export function createGallery(images) {
  const markup = images
    .map(
      ({
        webformatURL,
        largeImageURL,
        tags,
        likes,
        views,
        comments,
        downloads,
      }) => `
      <li class="gallery-item">
        <a class="gallery-link" href="${largeImageURL}">
          <img class="gallery-image" src="${webformatURL}" alt="${tags}" />
        </a>
        <div class="info-container">
          <p class="info-item"><b>Likes</b><span>${likes}</span></p>
          <p class="info-item"><b>Views</b><span>${views}</span></p>
          <p class="info-item"><b>Comments</b><span>${comments}</span></p>
          <p class="info-item"><b>Downloads</b><span>${downloads}</span></p>
        </div>
      </li>
    `
    )
    .join('');

  galleryContainer.insertAdjacentHTML('beforeend', markup);
  lightbox.refresh(); // Обновляем лайтбокс для новых элементов
}

// Очистка галереи
export function clearGallery() {
  galleryContainer.innerHTML = '';
}

// Показать лоадер (удаляем класс скрытия или добавляем класс анимации)
export function showLoader() {
  if (loaderElement) {
    loaderElement.classList.remove('is-hidden');
  }
}

// Скрыть лоадер
export function hideLoader() {
  if (loaderElement) {
    loaderElement.classList.add('is-hidden');
  }
}
