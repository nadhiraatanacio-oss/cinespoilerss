import axios from 'axios'

const BASE_URL = 'https://api.themoviedb.org/3'
const API_KEY = '2abeb767369f2896ff4b939d758a8476'

export const movieApi = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
    language: 'es-ES',
  },
})