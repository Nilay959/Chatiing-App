import axios from "axios";

const api = axios.create({
  baseURL: "https://chatiing-app.onrender.com/api",
});

/* ===========================
   ADD JWT TO EVERY REQUEST
=========================== */
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = token;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
