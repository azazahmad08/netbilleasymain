import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
});

export const getClients = () => api.get('/clients');
export const getClientById = (id) => api.get(`/clients/${id}`);
export const getDashboardStats = () => api.get('/clients/stats');
export const getInvoices = () => api.get('/clients/invoices');
export const createClient = (data) => api.post('/clients', data);
export const updateClient = (id, data) => api.put(`/clients/${id}`, data);
export const deleteClient = (id) => api.delete(`/clients/${id}`);
export const rechargeClient = (id, data) => api.post(`/clients/${id}/recharge`, data);
export const addClientNote = (id, note) => api.post(`/clients/${id}/notes`, { note });
export const getClientInvoices = (id) => api.get(`/clients/${id}/invoices`);

export const getTickets = () => api.get('/tickets');
export const createTicket = (data) => api.post('/tickets', data);
export const addComment = (id, text) => api.post(`/tickets/${id}/comments`, { text, sender: 'Admin' });

export const getAreas = () => api.get('/areas');
export const createArea = (data) => api.post('/areas', data);
export const createSubArea = (areaId, data) => api.post(`/areas/${areaId}/subareas`, data);

export const getRouters = () => api.get('/mikrotik');
export const getMikrotikStats = () => api.get('/mikrotik/stats');
export const getActiveMikrotikUsers = () => api.get('/mikrotik/active');
export const getRouterById = (id) => api.get(`/mikrotik/${id}`);
export const createRouter = (data) => api.post('/mikrotik', data);
export const updateRouter = (id, data) => api.put(`/mikrotik/${id}`, data);
export const deleteRouter = (id) => api.delete(`/mikrotik/${id}`);
export const pingRouter = (id) => api.get(`/mikrotik/${id}/ping`);
export const getRouterHistory = (id) => api.get(`/mikrotik/${id}/history`);
export const getRouterSecrets = (id) => api.get(`/mikrotik/${id}/secrets`);
export const getRouterProfiles = (id) => api.get(`/mikrotik/${id}/profiles`);
export const importRouterSecrets = (id) => api.post(`/mikrotik/${id}/import-secrets`);
export const monitorTraffic = (routerId, interfaceName) => api.get(`/mikrotik/${routerId}/monitor`, { params: { interface: interfaceName } });

export const getUsers = () => api.get('/users');
export const getCurrentUser = () => api.get('/users/me', { headers: { 'x-user-id': 'reseller-1' } });
export const getUserById = (id) => api.get(`/users/${id}`);
export const createUser = (data) => api.post('/users', data);
export const updateUser = (id, data) => api.put(`/users/${id}`, data);
export const addUserBalance = (id, amount) => api.post(`/users/${id}/add-balance`, { amount });

export const sendManualSMS = (number, message) => api.post('/sms/send-manual', { number, message });
export const sendClientSMS = (clientId, message) => api.post('/sms/send-client', { clientId, message });
export const sendBulkSMS = (messages) => api.post('/sms/send-bulk', { messages });
export const getSMSBalance = () => api.get('/sms/balance');

export default api;
