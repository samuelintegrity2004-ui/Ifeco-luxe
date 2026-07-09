import axiosClient from './axiosClient';

export const userApi = {
  updateProfile: (data) => axiosClient.put('/users/profile', data),
  addAddress: (data) => axiosClient.post('/users/addresses', data),
  updateAddress: (id, data) => axiosClient.put(`/users/addresses/${id}`, data),
  deleteAddress: (id) => axiosClient.delete(`/users/addresses/${id}`),
  trackRecentlyViewed: (productId) => axiosClient.post('/users/recently-viewed', { productId }),
};
