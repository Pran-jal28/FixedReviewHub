import axiosInstance from './axiosInstance';

export const authService = {
  login: async (credentials) => {
    // Mock implementation - replace with actual API call
    // const response = await axiosInstance.post('/auth/login', credentials);
    // return response.data;
    
    // Mock response for UI development
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          token: 'mock-jwt-token-' + Date.now(),
          user: {
            id: 1,
            email: credentials.email,
            name: credentials.email.split('@')[0],
            avatar: null,
          },
        });
      }, 800);
    });
  },

  register: async (userData) => {
    // Mock implementation
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          token: 'mock-jwt-token-' + Date.now(),
          user: {
            id: Date.now(),
            email: userData.email,
            name: userData.name,
            avatar: null,
          },
        });
      }, 800);
    });
  },

  logout: () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('user');
  },

  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },
};