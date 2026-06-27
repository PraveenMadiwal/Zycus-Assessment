import axios from "axios";

/**
 * Central Axios Instance
 *
 * Every API request in the project
 * goes through this instance.
 *
 * Benefits:
 * - Single Base URL
 * - Automatic JWT/Auth headers
 * - Easy error handling
 */

const api = axios.create({
  baseURL: "/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor: Add authentication token to every request
api.interceptors.request.use(
  (config) => {
    const user = localStorage.getItem("user");
    if (user) {
      try {
        const userData = JSON.parse(user);
        // Add Authorization header with Bearer token
        // Using email as token for demo purposes (backend can validate)
        if (userData.email) {
          config.headers.Authorization = `Bearer ${userData.email}`;
        }
      } catch (error) {
        console.error("Error parsing stored user data:", error);
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor: Handle 403 errors (unauthorized)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 403) {
      console.warn("Access denied (403). Please ensure you are logged in.");
      // Optionally redirect to login if needed
      if (window.location.pathname !== "/login") {
        // You can uncomment below to auto-redirect on 403
        // window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

export default api;