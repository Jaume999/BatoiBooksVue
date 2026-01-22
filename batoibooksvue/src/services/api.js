import axios from 'axios';

const api = axios.create({
    // Si el .env falla, usa localhost:3000 por defecto
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000'
});

export default api;