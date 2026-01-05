import axios from "axios";
const axiosInstance = axios.create({
  baseURL: "https://localhost:7135/api",
  headers: { "Content-Type": "application/json" },
});

axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("kp@rngharteyR@sa99");
  if (token) {
    config.headers.Authorization = `Bear ${token}`;
  }
  return config;
});

export default axiosInstance;
