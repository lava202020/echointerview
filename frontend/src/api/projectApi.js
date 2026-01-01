import axios from 'axios';

// 创建axios实例，使用相对路径配置
const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// 响应拦截器：直接返回数据，统一处理错误
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.error || '服务器连接失败，请稍后重试';
    console.error('API Error:', message);
    return Promise.reject(message);
  }
);

/**
 * 研究项目与申请相关API封装
 */
export const projectApi = {
  // --- 项目相关 ---
  
  // 获取所有公开的研究项目 (Active状态)
  getAllProjects: () => api.get('/projects'),

  // 获取单个项目详情
  getProjectById: (id) => api.get(`/projects/${id}`),

  // 获取特定研究员发布的所有项目
  getResearcherProjects: (researcherId) => api.get(`/projects/researcher/${researcherId}`),

  // 创建新的研究项目
  createProject: (data) => api.post('/projects', data),

  // 删除项目
  deleteProject: (id) => api.delete(`/projects/${id}`),

  // --- 申请相关 ---

  // 提交参与申请
  submitApplication: (data) => api.post('/applications', data),

  // 获取单个申请详情
  getApplicationById: (id) => api.get(`/applications/${id}`),

  // 更新申请状态 (待定/接受/拒绝)
  updateApplicationStatus: (id, status) => api.put(`/applications/${id}/status`, { status }),

  // --- 管理员相关 ---

  // 获取待审核的招募项目列表
  getPendingProjects: () => api.get('/admin/projects?status=pending'),

  // 获取所有招募项目列表（含审核状态）
  getAllProjectsForAdmin: () => api.get('/admin/projects'),

  // 更新项目审核状态
  updateProjectAuditStatus: (id, status, reason = '') => 
    api.put(`/admin/projects/${id}/status`, { status, reason }),

  // 获取受访者数据库
  getParticipants: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return api.get(`/admin/participants${queryString ? `?${queryString}` : ''}`);
  },

  // 获取受访者详细信息
  getParticipantById: (id) => api.get(`/admin/participants/${id}`),

  // 获取管理员统计数据
  getAdminStatistics: () => api.get('/admin/statistics'),
};