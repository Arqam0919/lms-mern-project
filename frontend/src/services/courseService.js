import api from './api';

export const fetchCourses = () => api.get('/courses');
export const fetchCourseById = (id) => api.get(`/courses/${id}`);
export const createCourse = (payload) => api.post('/courses', payload);
export const updateCourse = (id, payload) => api.put(`/courses/${id}`, payload);
export const addLesson = (id, payload) => api.post(`/courses/${id}/lessons`, payload);
export const deleteCourse = (id) => api.delete(`/courses/${id}`);
