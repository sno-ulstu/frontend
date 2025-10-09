import axios from "axios";
import { API_URL, TOKEN } from "../config/api";

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${TOKEN}`,
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API error:", error);
    return Promise.reject(error);
  }
);

export const apiService = {
  getMembers: () => api.get("/manager"),
  getMembersImages: () => api.get("/manager/images"),
  getMember: (id) => api.get(`/manager/${id}`),
  createMember: (data) => api.post("/manager", data),
  updateMember: (id, data) => api.put(`/manager/${id}`, data),
  deleteMember: (id) => api.delete(`/manager/${id}`),

  getEvents: () => api.get("/project"),
  getEvent: (id) => api.get(`/project/${id}`),
  createEvent: (data, options = {}) => api.post("/project", data, options),
  updateEvent: (id, data, options = {}) =>
    api.put(`/project/${id}`, data, options),
  deleteEvent: (id, options = {}) => api.delete(`/project/${id}`, options),

  uploadFile: (endpoint, formData) => {
    return api.post(endpoint, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },
};
