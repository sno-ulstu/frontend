// API_URL автоматически подтянется из .env.development или .env.production
const API_URL = import.meta.env.VITE_API_URL !== undefined 
  ? import.meta.env.VITE_API_URL 
  : '';

export { API_URL };
