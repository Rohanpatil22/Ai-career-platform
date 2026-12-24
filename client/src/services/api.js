import axios from "axios";
import { signInUrl } from "./authRedirect.js";

const api= axios.create({

   // baseURL: "http://localhost:5000/api/",
    baseURL: import.meta.env.VITE_API_URL || (import.meta.env.PROD ? "/api" : "http://localhost:5000/api"),
    
    withCredentials: true,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const requestPath = error.config?.url || "";
    const isAuthForm = /\/auth\/(login|register)(?:\?|$)/.test(requestPath);
    if (error.response?.status === 401 && !error.config?.skipAuthRedirect && !isAuthForm && window.location.pathname !== "/login") {
      const currentPath = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      window.location.replace(signInUrl(currentPath));
    }
    return Promise.reject(error);
  }
);

export default api;
