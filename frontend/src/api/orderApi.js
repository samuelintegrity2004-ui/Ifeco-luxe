import axiosClient from './axiosClient';

export const orderApi = {
  create: (data) => axiosClient.post('/orders', data),
  pay: (id, data) => axiosClient.put(`/orders/${id}/pay`, data),
  myOrders: () => axiosClient.get('/orders/my-orders'),
  getOne: (id) => axiosClient.get(`/orders/${id}`),
};
