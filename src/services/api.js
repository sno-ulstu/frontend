import axios from "axios";
import { API_URL } from "../config/api";

const token = localStorage.getItem("token");

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
    // Authorization: `Bearer ${token}`,
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     console.error("API error:", error);
//     return Promise.reject(error);
//   }
// );

export const apiService = {
  homePageContent: () => api.get("/api/homepage/content"),
  getStatistics: () => api.get("/api/statistics"),
  getActivities: () => api.get("/api/activities"),
  getTargetAudience: () => api.get("/api/target-audience"),

  login: (username, password) =>
    api.post("/api/admin/login", { name: username, password: password }),
  verifyToken: () => api.get("/api/admin/verify"),

  getMembers: () => api.get("/api/manager"),
  getMembersImages: () => api.get("/api/manager/images"),
  getMember: (id) => api.get(`/api/manager/${id}`),
  //   createMember: (data) => api.post("/api/manager", data),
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

  getEvents: () => api.get("/api/project"),
  getEvent: (id) => api.get(`/api/project/${id}`),
  createEvent: (data, options = {}) => {
    const isFormData = data instanceof FormData;

    const headers = isFormData
      ? { "Content-Type": "multipart/form-data" }
      : { "Content-Type": "application/json" };

    return api.post("/api/project", data, {
      ...options,
      headers: { ...headers, ...options.headers },
    });
  },

  updateEvent: (id, data, options = {}) => {
    const isFormData = data instanceof FormData;
    const headers = isFormData
      ? { "Content-Type": "multipart/form-data" }
      : { "Content-Type": "application/json" };

    return api.put(`/api/project/${id}`, data, {
      ...options,
      headers: { ...headers, ...options.headers },
    });
  },
  //   createEvent: (data, options = {}) => api.post("/api/project", data, options),
  //   updateEvent: (id, data, options = {}) =>
  //     api.put(`/api/project/${id}`, data, options),
  deleteEvent: (id, options = {}) => api.delete(`/api/project/${id}`, options),

  uploadFile: (endpoint, formData) => {
    return api.post(endpoint, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },
};
