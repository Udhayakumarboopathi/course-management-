import api from './index';

export const login = (credentials) => api.post('/auth/login', credentials);
export const register = (userData) => api.post('/users/register', userData);
export const getCurrentUser = () => api.get('/users/me');
export const logout = () => api.post('/auth/logout');