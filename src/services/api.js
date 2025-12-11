import axios from "axios";
import { API_URL } from "../config/api";

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

export const apiService = {
  // Auth API
  login: (username, password) =>
    api.post("/api/admin/login", { name: username, password: password }),
  verifyToken: () => api.get("/api/admin/verify"),

  // Page Content API
  getPageContent: (page) => api.get(`/api/page/${page}`),
  getPageContentFull: (page) => api.get(`/api/page/full-${page}`),
  updatePageContent: (page, data) =>
    api.put(
      `/api/page/${page}`,
      data,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    ),

  // Metrics API
  getStatistics: () => api.get("/api/metrics"),

  // Activities API
  getActivities: () => api.get("/api/activitie"),
  createActivity: (data) =>
    api.post("/api/activitie", data, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  updateActivity: (id, data) =>
    api.put(`/api/activitie/${id}`, data, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  deleteActivity: (id) => api.delete(`/api/activitie/${id}`),

  // Social Links API
  getSocialLinks: () => api.get("/api/social"),
  createSocial: (data) =>
    api.post("/api/social", data, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  updateSocial: (id, data) =>
    api.put(`/api/social/${id}`, data, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  deleteSocial: (id) => api.delete(`/api/social/${id}`),

  // Target Audience API
  getTargetAudience: () => api.get("/api/audience"),
  createAudience: (data) =>
    api.post("/api/audience", data, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  updateAudience: (id, data) =>
    api.put(`/api/audience/${id}`, data, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  deleteAudience: (id) => api.delete(`/api/audience/${id}`),

  // Tags API
  getTags: () => api.get("/api/tag"),
  createTag: (data) =>
    api.post("/api/tag", data, {
      headers: { "Content-Type": "application/json" },
    }),
  updateTag: (id, data) =>
    api.put(`/api/tag/${id}`, data, {
      headers: { "Content-Type": "application/json" },
    }),
  deleteTag: (id) => api.delete(`/api/tag/${id}`),

  // Members API
  getMembersRoles: () => api.get("/api/manager/roles"),
  getMembersAvatars: (count = 3) =>
    api.get(`/api/manager/images?count=${count}`),
  getMembers: () => api.get("/api/manager"),
  getMember: (id) => api.get(`/api/manager/${id}`),
  createMember: (data) => {
    const isFormData = data instanceof FormData;
    return api.post("/api/manager", data, {
      headers: isFormData
        ? {
            "Content-Type": "multipart/form-data",
          }
        : undefined,
    });
  },

  updateMember: (id, data) => {
    const isFormData = data instanceof FormData;

    return api.put(`/api/manager/${id}`, data, {
      headers: isFormData
        ? {
            "Content-Type": "multipart/form-data",
          }
        : undefined,
    });
  },
  deleteMember: (id) => api.delete(`/api/manager/${id}`),

  // Events API
  getEvents: () => api.get("/api/event?with_managers=true"),
  getAllEvents: () => api.get("/api/event/all?with_managers=true"),
  getEvent: (id) => api.get(`/api/event/${id}?with_managers=true`),

  createEvent: (data, options = {}) => {
    const isFormData = data instanceof FormData;

    const headers = isFormData
      ? { "Content-Type": "multipart/form-data" }
      : { "Content-Type": "application/json" };

    return api.post("/api/event", data, {
      ...options,
      headers: { ...headers, ...options.headers },
    });
  },

  updateEvent: (id, data, options = {}) => {
    const isFormData = data instanceof FormData;
    const headers = isFormData
      ? { "Content-Type": "multipart/form-data" }
      : { "Content-Type": "application/json" };

    return api.put(`/api/event/${id}`, data, {
      ...options,
      headers: { ...headers, ...options.headers },
    });
  },
  deleteEvent: (id, options = {}) => api.delete(`/api/event/${id}`, options),
};
