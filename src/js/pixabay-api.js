import axios from 'axios';

const API_KEY = '56131780-53206f25f9992fd25cf079e43';
const BASE_URL = 'https://pixabay.com/api/';

export function getImagesByQuery(query) {
  const searchParams = {
    key: API_KEY,
    q: query,
    image_type: 'photo',
    orientation: 'horizontal',
    safesearch: true,
  };

  return axios.get(BASE_URL, { params: searchParams }).then(response => {
    // Возвращаем свойство data из полученного ответа
    return response.data;
  });
}
