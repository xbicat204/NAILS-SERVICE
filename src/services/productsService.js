import api from './api';

export const productsService = {
  async getProducts(params = {}) {
    const response = await api.get('/products', { params });
    return response.data;
  },

  async getProductById(id) {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },

  async createProduct(payload) {
    const response = await api.post('/products', payload);
    return response.data;
  },

  async updateProduct(id, payload) {
    const response = await api.put(`/products/${id}`, payload);
    return response.data;
  },

  async deleteProduct(id) {
    await api.delete(`/products/${id}`);
  }
};
