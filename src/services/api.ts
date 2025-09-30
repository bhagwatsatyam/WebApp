import axios from 'axios';

// Correctly set the API_URL to match your Spring Boot backend's port
const API_URL = 'http://localhost:8085';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add the authentication token to headers
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      // Ensure the 'Authorization' header is set correctly
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle authentication errors (e.g., 401 Unauthorized)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear user data from local storage on authentication failure
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      // Redirect to the login page
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// API endpoints for authentication
export const authApi = {
  login: (email: string, password: string) =>
    api.post('/api/auth/login', { email, password }),
  signup: (name: string, email: string, password: string) =>
    api.post('/api/auth/signup', { name, email, password }),
};

// API endpoints for courses
export const courseApi = {
  getAll: (params?: { search?: string; category?: string; level?: string }) =>
    api.get('/api/courses', { params }),
  getById: (id: string) => api.get(`/api/courses/${id}`),
};

// API endpoints for user-specific actions
export const userApi = {
  getDashboard: () => api.get('/api/user/dashboard'),
  enroll: (courseId: string) => api.post(`/api/user/enroll/${courseId}`),
  getProfile: () => api.get('/api/user/profile'),
  getCart: () => api.get('/api/user/cart'),
  addToCart: (courseId: string) => api.post(`/api/user/cart/add/${courseId}`),
  removeFromCart: (courseId: string) => api.delete(`/api/user/cart/remove/${courseId}`),
  getProgress: () => api.get('/api/user/progress'),
  updateProgress: (courseId: string, percentage: number) => api.post(`/api/user/progress/update/${courseId}?percentage=${percentage}`),
};

// API endpoints for the AI chat feature
export const chatApi = {
  sendMessage: (message: string) => api.post('/api/ai/chat', { message }),
};

export default api;
