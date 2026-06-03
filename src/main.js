import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';

import { getImagesByQuery } from './js/pixabay-api.js';
import {
  createGallery,
  clearGallery,
  showLoader,
  hideLoader,
} from './js/render-functions.js';

const searchForm = document.querySelector('.form');

searchForm.addEventListener('submit', handleSearch);

function handleSearch(event) {
  event.preventDefault();

  // Получаем и тримим значение из инпута (name="search-text" согласно Screenshot 2026-06-02 at 20.12.12.jpg)
  const form = event.currentTarget;
  const searchQuery = form.elements['search-text'].value.trim();

  // Валидация на пустую строку (Screenshot 2026-06-02 at 20.12.25.jpg)
  if (searchQuery === '') {
    iziToast.warning({
      title: 'Warning',
      message: 'Please enter a search query!',
      position: 'topRight',
    });
    return;
  }

  // Очищаем галерею перед новым поиском и показываем лоадер
  clearGallery();
  showLoader();

  getImagesByQuery(searchQuery)
    .then(data => {
      // Если бэкенд вернул пустой массив hits (Screenshot 2026-06-02 at 20.12.30.jpg)
      if (data.hits.length === 0) {
        iziToast.error({
          message:
            'Sorry, there are no images matching your search query. Please try again!',
          position: 'topRight',
          backgroundColor: '#ef4040',
          messageColor: '#fff',
        });
        return;
      }

      // Если изображения найдены — отрисовываем их
      createGallery(data.hits);
    })
    .catch(error => {
      console.error(error);
      iziToast.error({
        title: 'Error',
        message: 'Something went wrong. Please try again later.',
        position: 'topRight',
      });
    })
    .finally(() => {
      // В любом случае прячем лоадер и сбрасываем форму
      hideLoader();
      form.reset();
    });
}
