import axios from 'axios';

function normalizeApiBaseURL(value) {
  const url = String(value || '').trim().replace(/\/+$/, '');
  if (!url) return '/api';
  return url.endsWith('/api') ? url : `${url}/api`;
}

const API = axios.create({
  // Without an environment variable, the built-in Next.js catalogue API is used.
  // Set NEXT_PUBLIC_API_BASE_URL to your Express server URL for the full backend.
  baseURL: normalizeApiBaseURL(process.env.NEXT_PUBLIC_API_BASE_URL),
  timeout: 10000,
});

API.interceptors.request.use((config) => {
  if (typeof window === 'undefined') return config;

  const userInfo = window.localStorage.getItem('userInfo');
  if (userInfo) {
    try {
      const { token } = JSON.parse(userInfo);
      if (token) config.headers.Authorization = `Bearer ${token}`;
    } catch {
      window.localStorage.removeItem('userInfo');
    }
  }

  return config;
});

export const fetchProducts = (params = {}) => API.get('/products', { params });
export const fetchProductById = (id) => API.get(`/products/${encodeURIComponent(id)}`);
export const login = (formData) => API.post('/auth/login', formData);
export const register = (formData) => API.post('/auth/register', formData);
export const createOrder = (orderData) => API.post('/orders', orderData);
export const fetchMyOrders = () => API.get('/orders/user');

// Admin endpoints
export const fetchAllOrders = () => API.get('/orders');
export const updateOrderStatus = (id, status) => API.put(`/orders/${id}/status`, { status });
export const addProduct = (productData) => API.post('/products', productData);
export const updateProduct = (id, productData) => API.put(`/products/${id}`, productData);
export const deleteProduct = (id) => API.delete(`/products/${id}`);

// User list endpoints
export const fetchWishlist = () => API.get('/users/wishlist');
export const addToWishlist = (productId) => API.put('/users/wishlist', { productId });
export const fetchCompareList = () => API.get('/users/compare');
export const addToCompare = (productId) => API.put('/users/compare', { productId });
export const removeFromUserList = (type, id) => API.delete(`/users/${type}/${id}`);

export default API;
