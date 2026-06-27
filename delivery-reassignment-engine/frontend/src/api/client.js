import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
  timeout: 10000
});

export const fetchAgents = () => api.get('/agents').then((response) => response.data);
export const fetchOrders = () => api.get('/orders').then((response) => response.data);
export const fetchSuggestions = () => api.get('/suggestions').then((response) => response.data);
export const setAgentStatus = (id, status) => api.patch(`/agents/${id}/status`, { status }).then((response) => response.data);
export const createSuggestion = (orderId) => api.post(`/orders/${orderId}/suggest`).then((response) => response.data);
export const decideSuggestion = (id, status) => api.patch(`/suggestions/${id}`, { status }).then((response) => response.data);
export const fetchRoutingStrategy = () => api.get('/admin/routing-strategy').then((response) => response.data);
export const updateRoutingStrategy = (strategy) => api.put('/admin/routing-strategy', { strategy }).then((response) => response.data);
