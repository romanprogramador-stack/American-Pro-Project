import axios from 'axios';

const configuredApiUrl = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';
const apiBaseUrl = configuredApiUrl.startsWith('http')
  ? configuredApiUrl
  : `https://${configuredApiUrl}`;

const api = axios.create({ baseURL: apiBaseUrl, timeout: 15000 });
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('medicore_token');
  if (token) config.headers.Authorization = 'Bearer ' + token;
  return config;
});
export default api;
