import axiosInstance from './axiosInstance';

export const authService = {

  login: async (credentials) => {
    const response = await axiosInstance.post('/auth/login', credentials);

    const data = response.data;

    // handle different backend formats
    const token = data.token || data.accessToken;
    const user = data.user || data.userDto;

    localStorage.setItem('accessToken', token);
    localStorage.setItem('user', JSON.stringify(user));

    return data;
  },

  register: async (userData) => {
    const response = await axiosInstance.post('/auth/register', userData);

    const data = response.data;

    const token = data.token || data.accessToken;
    const user = data.user || data.userDto;

    localStorage.setItem('accessToken', token);
    localStorage.setItem('user', JSON.stringify(user));

    return data;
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