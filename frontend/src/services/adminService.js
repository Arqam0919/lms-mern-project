import api from './api';

export const fetchAdminStats = () => api.get('/admin/stats');
export const seedDefaultData = () => api.post('/admin/seed');
