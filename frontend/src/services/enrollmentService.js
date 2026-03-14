import api from './api';

export const enroll = (courseId) => api.post('/enroll', { courseId });
export const getMyCourses = () => api.get('/enroll/my-courses');
