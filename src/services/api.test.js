import { API_URL } from "../config/api";

const fetchAPI = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`Ошибка HTTP: ${response.status}`);
    }

    const contentType = response.headers.get("content-type");
    if (contentType && contentType.includes("application/json")) {
      return await response.json();
    }

    return await response.text();
  } catch (error) {
    console.error(`Ошибка API (${endpoint}):`, error);
    throw error;
  }
};

export const membersAPI = {
  getAll: () => fetchAPI("/manager"),
  getById: (id) => fetchAPI(`/manager/${id}`),
  create: (data) => {
    const formData = new FormData();

    Object.keys(data).forEach((key) => {
      if (data[key] !== null && data[key] !== undefined) {
        formData.append(key, data[key]);
      }
    });

    return fetch(`${API_URL}/manager`, {
      method: "POST",
      body: formData,
    }).then((response) => {
      if (!response.ok)
        throw new Error(`HTTP error! Status: ${response.status}`);
      return response.json();
    });
  },
  update: (id, data) => {
    const formData = new FormData();

    Object.keys(data).forEach((key) => {
      if (data[key] !== null && data[key] !== undefined) {
        formData.append(key, data[key]);
      }
    });

    return fetch(`${API_URL}/manager/${id}`, {
      method: "PUT",
      body: formData,
    }).then((response) => {
      if (!response.ok)
        throw new Error(`HTTP error! Status: ${response.status}`);
      return response.json();
    });
  },
  delete: (id) => fetchAPI(`/manager/${id}`, { method: "DELETE" }),
};

export const eventsAPI = {
  getAll: () => fetchAPI("/projects"),
  getById: (id) => fetchAPI(`/project/${id}`),
  create: (data) => {
    const formData = new FormData();

    Object.keys(data).forEach((key) => {
      if (data[key] !== null && data[key] !== undefined) {
        formData.append(key, data[key]);
      }
    });

    return fetch(`${API_URL}/project`, {
      method: "POST",
      body: formData,
    }).then((response) => {
      if (!response.ok)
        throw new Error(`HTTP error! Status: ${response.status}`);
      return response.json();
    });
  },
  update: (id, data) => {
    const formData = new FormData();

    Object.keys(data).forEach((key) => {
      if (data[key] !== null && data[key] !== undefined) {
        formData.append(key, data[key]);
      }
    });

    return fetch(`${API_URL}/project/${id}`, {
      method: "PUT",
      body: formData,
    }).then((response) => {
      if (!response.ok)
        throw new Error(`HTTP error! Status: ${response.status}`);
      return response.json();
    });
  },
  delete: (id) => fetchAPI(`/project/${id}`, { method: "DELETE" }),
};
