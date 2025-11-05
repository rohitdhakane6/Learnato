import axios from "axios";

const API_BASE = import.meta.env.VITE_SERVER_URL || "http://localhost:8080";

export const api = axios.create({
  baseURL: `${API_BASE}/api`,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});
