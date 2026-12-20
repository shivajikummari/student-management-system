import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' }
});

export async function fetchStudents(filters = {}) {
  const response = await api.get('/students', { params: filters });
  return response.data;
}

export async function fetchStudentStats() {
  const response = await api.get('/students/stats/summary');
  return response.data.data;
}

export async function createStudent(student) {
  const response = await api.post('/students', student);
  return response.data;
}

export async function updateStudent(id, student) {
  const response = await api.put(`/students/${id}`, student);
  return response.data;
}

export async function removeStudent(id) {
  const response = await api.delete(`/students/${id}`);
  return response.data;
}

export function getErrorMessage(error) {
  return error.response?.data?.message || 'Unable to complete the request. Please try again.';
}
