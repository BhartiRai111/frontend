import axios from "axios";

// Base URL is expected to come from an environment variable so it can differ
// between local dev, staging and production. Falls back to a relative "/api"
// path (works nicely behind a dev-server proxy) until a real backend is set.
const baseURL = import.meta.env.VITE_API_BASE_URL || "/api";

export const apiClient = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach the JWT (if present) to every outgoing request.
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Centralised 401 handling — clears the stale token so ProtectedRoute can
// bounce the user back to /login on the next render.
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      localStorage.removeItem("token");
    }
    return Promise.reject(error);
  },
);

export default apiClient;
