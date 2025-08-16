import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3002",
  withCredentials: true, // send/receive refreshToken cookie
});

// Attach access token from localStorage if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auto refresh on 401 and retry once
let isRefreshing = false;
let pending = [];

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const { config, response } = error;
    if (response && response.status === 401 && !config.__isRetry) {
      if (isRefreshing) {
        await new Promise((resolve) => pending.push(resolve));
      } else {
        isRefreshing = true;
        try {
          const { data } = await api.post("/api/auth/refresh");
          localStorage.setItem("accessToken", data.accessToken);
          pending.forEach((r) => r());
          pending = [];
        } catch (e) {
          pending = [];
          localStorage.removeItem("accessToken");
          throw e;
        } finally {
          isRefreshing = false;
        }
      }
      config.__isRetry = true;
      config.headers.Authorization = `Bearer ${localStorage.getItem(
        "accessToken"
      )}`;
      return api(config);
    }
    throw error;
  }
);

export default api;
