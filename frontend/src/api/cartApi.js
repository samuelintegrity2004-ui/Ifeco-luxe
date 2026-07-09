import axiosClient from './axiosClient';

export const cartApi = {
  get: () => axiosClient.get('/cart'),
  add: (productId, quantity = 1) => axiosClient.post('/cart', { productId, quantity }),
  update: (productId, quantity) => axiosClient.put('/cart', { productId, quantity }),
  remove: (productId) => axiosClient.delete(`/cart/${productId}`),
  clear: () => axiosClient.delete('/cart'),
  applyCoupon: (code) => axiosClient.post('/cart/coupon', { code }),
};
