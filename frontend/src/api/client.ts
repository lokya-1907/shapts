import axios from 'axios';

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000/api',
  withCredentials: false
});

client.interceptors.request.use((config) => {
  const auth = localStorage.getItem('shapts-auth');
  if (auth) {
    const { accessToken } = JSON.parse(auth);
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
  }
  return config;
});

export default client;

