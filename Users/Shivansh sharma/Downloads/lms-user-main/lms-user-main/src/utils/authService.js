import axios from 'axios';

const TOKEN_KEY = 'jwtToken';
const API_URL = 'http://localhost:8080';
export const API_KEY = '12345'; // Adding back for Training component

// Create axios instance with default config
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
    'X-API-Key': API_KEY
  }
});

export const setToken = (token) => {
  localStorage.setItem(TOKEN_KEY, token);
  // Set token for future requests
  api.defaults.headers.common['Authorization'] = token;
};

export const getToken = () => {
  return localStorage.getItem(TOKEN_KEY);
};

export const removeToken = () => {
  localStorage.removeItem(TOKEN_KEY);
  // Remove token from future requests
  delete api.defaults.headers.common['Authorization'];
};

export const isAuthenticated = () => {
  const token = getToken();
  return !!token;
};

export const LoginUser = async ({ payload }) => {
  try {
    const response = await api.post('/login', payload, {
      headers: {
        'X-API-Key': API_KEY
      }
    });
    if (response.data.message === "Login successful") {
      setToken(API_KEY);
    }
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

// Load user data from localStorage
export const loadUserData = () => {
  try {
    const userData = localStorage.getItem('user_data');
    if (userData) {
      return JSON.parse(userData);
    }
    return null;
  } catch (error) {
    console.error("Error loading user data", error);
    return null;
  }
};

// Logout user
export const logoutUser = () => {
  localStorage.removeItem('user_data');
  removeToken();
};

// Export the api instance as apiClient
export const apiClient = api;