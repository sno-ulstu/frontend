const API_URL = import.meta.env?.VITE_API_URL || "http://localhost:5000";
const TOKEN =
  import.meta.env?.VITE_API_TOKEN ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1lIjoiQW5kcmV5IiwiaWF0IjoxNzYwMDI2NTU2fQ.nT324UtJccauVGYgxaDArp1lLGp8ikEWZpRJv71-W0I";

export { API_URL, TOKEN };
