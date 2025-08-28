import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  getProfile: () => api.get('/auth/profile'),
};

// Blog API
export const blogAPI = {
  getAllPosts: (params) => api.get('/blogs', { params }),
  getPostById: (id) => api.get(`/blogs/${id}`),
  createPost: (postData) => api.post('/blogs', postData),
  updatePost: (id, postData) => api.put(`/blogs/${id}`, postData),
  deletePost: (id) => api.delete(`/blogs/${id}`),
  toggleLike: (id) => api.post(`/blogs/${id}/like`),
};

// Comment API
export const commentAPI = {
  getComments: (postId) => api.get(`/comments/${postId}`),
  addComment: (postId, content) => api.post(`/comments/${postId}`, { content }),
  deleteComment: (id) => api.delete(`/comments/${id}`),
};

// User API
export const userAPI = {
  getAllUsers: () => api.get('/users'),
  getUserPosts: () => api.get('/users/posts'),
  updateProfile: (userData) => api.put('/users/profile', userData),
  deleteUser: (id) => api.delete(`/users/${id}`),
};

export default api;
