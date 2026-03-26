import api from './api';

export const messagesService = {
  async getMessages(params = {}) {
    const response = await api.get('/messages', { params });
    return response.data;
  },

  async getMessagesByUser(userId) {
    const response = await api.get('/messages', {
      params: {
        userId,
        _sort: 'createdAt',
        _order: 'asc'
      }
    });

    return response.data;
  },

  async createMessage(payload) {
    const response = await api.post('/messages', payload);
    return response.data;
  },

  async updateMessage(id, payload) {
    const response = await api.put(`/messages/${id}`, payload);
    return response.data;
  }
};
