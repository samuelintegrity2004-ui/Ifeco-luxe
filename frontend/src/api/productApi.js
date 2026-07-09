import axiosClient from './axiosClient';

export const productApi = {
  getAll: (params) => axiosClient.get('/products', { params }),
  getOne: (idOrSlug) => axiosClient.get(`/products/${idOrSlug}`),
  getRelated: (idOrSlug) => axiosClient.get(`/products/${idOrSlug}/related`),
  createReview: (id, data) => axiosClient.post(`/products/${id}/reviews`, data),
};
