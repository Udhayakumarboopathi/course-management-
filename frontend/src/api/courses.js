// src/api/courses.js
import api from './index';

// Fetch all courses
export const getCourses = () => {
  return api.get('/courses');
};

// Fetch a single course by ID
export const getCourse = (id) => {
  return api.get(`/courses/${id}`);
};

// Create a new course
export const createCourse = (data) => {
  return api.post('/courses', data);
};

// Update an existing course
export const updateCourse = (id, data) => {
  return api.put(`/courses/${id}`, data);
};

// Delete a course
export const deleteCourse = (id) => {
  return api.delete(`/courses/${id}`);
};
