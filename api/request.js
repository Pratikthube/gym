import axios from "axios";
import { getTokens, storeTokens } from "./authStorage";

const api = axios.create({
  baseURL: "",
  timeout: 10000,
});

api.interceptors.request.use(async (config) => {
  const tokens = await getTokens();
  if (tokens?.accessToken) {
    config.headers.Authorization = `Bearer ${tokens.accessToken}`;
  }
  return config;
});

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    error ? prom.reject(error) : prom.resolve(token);
  });
  failedQueue = [];
};

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise(function (resolve, reject) {
          failedQueue.push({ resolve, reject });
        }).then((token) => {
          originalRequest.headers.Authorization = `Bearer ${token}`;
          return api(originalRequest);
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const tokens = await getTokens();
        const res = await axios.post("https://api.example.com/auth/refresh", {
          refreshToken: tokens.refreshToken,
        });

        await storeTokens(res.data.accessToken, res.data.refreshToken);
        api.defaults.headers.common.Authorization = `Bearer ${res.data.accessToken}`;
        processQueue(null, res.data.accessToken);

        return api(originalRequest);
      } catch (err) {
        processQueue(err, null);
        throw err;
      } finally {
        isRefreshing = false;
      }
    }
    throw error;
  }
);

export default api;
