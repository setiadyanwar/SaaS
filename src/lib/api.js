import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Authentication
export const authAPI = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (name, email, password) => api.post('/auth/register', { name, email, password }),
  logout: () => api.post('/auth/logout'),
  getMe: () => api.get('/auth/me')
};

// Workspaces
export const workspacesAPI = {
  getAll: () => api.get('/workspaces'),
  getById: (id) => api.get(`/workspaces/${id}`),
  create: (data) => api.post('/workspaces', data),
  update: (id, data) => api.put(`/workspaces/${id}`, data),
  delete: (id) => api.delete(`/workspaces/${id}`),
  addMember: (id, data) => api.post(`/workspaces/${id}/members`, data)
};

// Projects
export const projectsAPI = {
  getAll: (workspaceId) => api.get('/projects', { params: { workspace_id: workspaceId } }),
  getById: (id) => api.get(`/projects/${id}`),
  create: (data) => api.post('/projects', data),
  update: (id, data) => api.put(`/projects/${id}`, data),
  delete: (id) => api.delete(`/projects/${id}`)
};

// Tasks
export const tasksAPI = {
  getAll: (filters = {}) => api.get('/tasks', { params: filters }),
  getById: (id) => api.get(`/tasks/${id}`),
  create: (data) => api.post('/tasks', data),
  update: (id, data) => api.put(`/tasks/${id}`, data),
  updateStatus: (id, status) => api.patch(`/tasks/${id}/status`, { status }),
  delete: (id) => api.delete(`/tasks/${id}`),
  addComment: (id, comment) => api.post(`/tasks/${id}/comments`, { comment })
};

// Analytics & Dashboard
export const analyticsAPI = {
  getDashboard: () => api.get('/analytics/dashboard'),
  getProject: (id) => api.get(`/analytics/projects/${id}`),
  getWorkspace: (id) => api.get(`/analytics/workspaces/${id}`)
};

export const dashboardAPI = {
  getSummary: () => api.get('/analytics/dashboard')
};

export const workspaceAPI = workspacesAPI;

// Users
export const usersAPI = {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data) => api.put('/users/profile', data),
  changePassword: (data) => api.put('/users/password', data),
  search: (query) => api.get('/users/search', { params: { q: query } })
};

export default api;
