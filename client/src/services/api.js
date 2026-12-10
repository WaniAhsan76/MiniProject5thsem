import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor: attach JWT token if present
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('dsa_hub_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: handle 401 unauthenticated
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      if (
        !window.location.pathname.includes('/login') &&
        !window.location.pathname.includes('/register')
      ) {
        // Optional: Token expired
      }
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
  forgotPassword: (data) => api.post('/auth/forgot-password', data),
  resetPassword: (token, password) => api.put(`/auth/reset-password/${token}`, { password }),
  verifyEmail: (token) => api.get(`/auth/verify-email/${token}`),
  googleAuth: (data) => api.post('/auth/google', data),
  updateProfile: (data) => api.put('/auth/update-profile', data),
  changePassword: (data) => api.put('/auth/change-password', data),
};

export const problemsAPI = {
  getAll: (params) => api.get('/problems', { params }),
  getById: (id) => api.get(`/problems/${id}`),
  getBySlug: (slug) => api.get(`/problems/${slug}`),
  getByPattern: (patternId) => api.get(`/problems/pattern/${patternId}`),
  toggleBookmark: (id, list) => api.post(`/problems/${id}/bookmark`, { list }),
  toggleComplete: (id) => api.post(`/problems/${id}/toggle-complete`),
  getRecommended: () => api.get('/problems/random/recommend'),
  globalSearch: (q) => api.get('/problems/search/global', { params: { q } }),
  create: (data) => api.post('/problems', data),
  update: (id, data) => api.put(`/problems/${id}`, data),
  delete: (id) => api.delete(`/problems/${id}`),
};
export const problemAPI = problemsAPI;

export const patternsAPI = {
  getAll: () => api.get('/patterns'),
  getBySlug: (slug) => api.get(`/patterns/${slug}`),
  getProgress: (slug) => api.get(`/patterns/${slug}/progress`),
  create: (data) => api.post('/patterns', data),
  update: (id, data) => api.put(`/patterns/${id}`, data),
  delete: (id) => api.delete(`/patterns/${id}`),
};
export const patternAPI = patternsAPI;

export const submissionsAPI = {
  run: (data) => api.post('/submissions/run', data),
  submit: (data) => api.post('/submissions', data),
  create: (data) => api.post('/submissions', data),
  getUserSubmissions: (problemId) => api.get(`/submissions/problem/${problemId}`),
  getForProblem: (problemId) => api.get(`/submissions/problem/${problemId}`),
  getRecent: () => api.get('/submissions/recent'),
  getStats: () => api.get('/submissions/stats'),
};
export const submissionAPI = submissionsAPI;

export const progressAPI = {
  get: () => api.get('/progress'),
  getDashboard: () => api.get('/progress'),
  getActivity: () => api.get('/progress/activity'),
  getWeekly: () => api.get('/progress/weekly'),
  getWeeklyActivity: () => api.get('/progress/weekly'),
  getPatterns: () => api.get('/progress/patterns'),
  getRecommended: () => api.get('/progress/recommendations'),
  getRecommendations: () => api.get('/progress/recommendations'),
  updateDailyGoal: (dailyGoal) => api.put('/progress/daily-goal', { dailyGoal }),
  setDailyGoal: (dailyGoal) => api.put('/progress/daily-goal', { dailyGoal }),
};

export const studyPlansAPI = {
  getAll: () => api.get('/study-plans'),
  getById: (id) => api.get(`/study-plans/${id}`),
  getBySlug: (slug) => api.get(`/study-plans/${slug}`),
  enroll: (id) => api.post(`/study-plans/enroll/${id}`),
  updateProgress: (id, day) => api.put(`/study-plans/progress/${id}`, { day }),
  create: (data) => api.post('/study-plans', data),
  update: (id, data) => api.put(`/study-plans/${id}`, data),
  delete: (id) => api.delete(`/study-plans/${id}`),
};
export const studyPlanAPI = studyPlansAPI;

export const bookmarksAPI = {
  getAll: (params) => api.get('/bookmarks', { params }),
  add: (data) => api.post('/bookmarks', data),
  remove: (id) => api.delete(`/bookmarks/${id}`),
  getLists: () => api.get('/bookmarks/lists'),
};
export const bookmarkAPI = bookmarksAPI;

export const notesAPI = {
  getAll: (params) => api.get('/notes', { params }),
  getByProblem: (problemId) => api.get(`/notes/problem/${problemId}`),
  getForProblem: (problemId) => api.get(`/notes/problem/${problemId}`),
  save: (data) => api.post('/notes', data),
  create: (data) => api.post('/notes', data),
  update: (id, data) => api.put(`/notes/${id}`, data),
  delete: (id) => api.delete(`/notes/${id}`),
};
export const noteAPI = notesAPI;

export const discussionsAPI = {
  getAll: (params) => api.get('/discussions', { params }),
  create: (data) => api.post('/discussions', data),
  toggleLike: (id) => api.post(`/discussions/${id}/like`),
  addComment: (id, content) => api.post(`/discussions/${id}/comment`, { content }),
  report: (id, reason) => api.post(`/discussions/${id}/report`, { reason }),
  delete: (id) => api.delete(`/discussions/${id}`),
};
export const discussionAPI = discussionsAPI;

export const leaderboardAPI = {
  get: (params) => {
    const tf = typeof params === 'object' ? params.timeframe || 'all-time' : params || 'all-time';
    return api.get(`/leaderboard/${tf}`);
  },
};

export const achievementsAPI = {
  getAll: () => api.get('/achievements'),
  getUser: () => api.get('/achievements/user'),
};
export const achievementAPI = achievementsAPI;

export const adminAPI = {
  getStats: () => api.get('/admin/dashboard'),
  getDashboard: () => api.get('/admin/dashboard'),
  getUsers: (params) => api.get('/admin/users', { params }),
  updateUser: (id, data) => api.put(`/admin/users/${id}`, data),
  updateUserRole: (id, data) => api.put(`/admin/users/${id}`, data),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
  createProblem: (data) => api.post('/problems', data),
  deleteProblem: (id) => api.delete(`/problems/${id}`),
  getSubmissions: (params) => api.get('/admin/submissions', { params }),
  getAnalytics: () => api.get('/admin/analytics'),
  getReports: () => api.get('/admin/reports'),
  resolveReport: (id, data) => api.put(`/admin/reports/${id}`, data),
};

export const executeAPI = {
  runCode: (data) => api.post('/execute/run', data),
  runDirect: (data) => api.post('/execute/run', data),
  getAiTutor: (data) => api.post('/execute/ai-tutor', data),
};

export const aiAPI = {
  getHint: (problemId, level) => api.post('/execute/ai-tutor', { problemId, type: 'hint', hintLevel: level }),
  reviewCode: (problemId, code, language) => api.post('/execute/ai-tutor', { problemId, code, language, type: 'review' }),
};

export const notificationsAPI = {
  getAll: () => api.get('/notifications'),
  markRead: (id) => api.put(`/notifications/${id}/read`),
  markAllRead: () => api.put('/notifications/read-all'),
  delete: (id) => api.delete(`/notifications/${id}`),
};

export const usersAPI = {
  getProfile: (username) => api.get(username ? `/users/profile/${username}` : '/auth/me'),
  getStats: () => api.get('/users/stats'),
  updateAvatar: (avatar) => api.put('/users/avatar', { avatar }),
};
export const userAPI = usersAPI;

export default api;
