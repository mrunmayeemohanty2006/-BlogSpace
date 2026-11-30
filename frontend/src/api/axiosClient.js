import axios from 'axios';

// When VITE_API_URL is specified (e.g., http://localhost:5000), append /api.
// Otherwise, default to relative /api which uses the Vite proxy during local development.
const rawBase = import.meta.env.VITE_API_URL;
const baseURL = rawBase ? `${rawBase.replace(/\/+$/, '')}/api` : '/api';

const axiosClient = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 15000
});

// Response interceptor to format errors consistently
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const customMessage =
      error.response?.data?.message ||
      (error.response?.data?.errors && error.response.data.errors.map(e => e.message).join(', ')) ||
      error.message ||
      'An unexpected error occurred';

    const enhancedError = new Error(customMessage);
    enhancedError.status = error.response?.status;
    enhancedError.data = error.response?.data;
    return Promise.reject(enhancedError);
  }
);

export default axiosClient;
