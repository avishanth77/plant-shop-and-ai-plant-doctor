import api from './axios';

export const loginUser = async (username, password) => {
  const { data } = await api.post('/api/auth/login/', { username, password });
  return data;
};

export const registerUser = async (userData) => {
  const { data } = await api.post('/api/auth/register/', userData);
  return data;
};

export const getProfile = async () => {
  const { data } = await api.get('/api/auth/profile/');
  return data;
};

export const updateProfile = async (profileData) => {
  const { data } = await api.put('/api/auth/profile/', profileData);
  return data;
};

export const refreshToken = async (refresh) => {
  const { data } = await api.post('/api/auth/refresh/', { refresh });
  return data;
};
