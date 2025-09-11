import axios from "axios";
import type {
  DashboardData,
  LoginCredentials,
  RegisterData,
  TestResult,
} from "../types";

const API_BASE_URL =
  import.meta.env.VITE_API_URL;


const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (credentials: LoginCredentials) =>
    api.post("/auth/login", credentials),

  register: (userData: Omit<RegisterData, "confirmPassword">) =>
    api.post("/auth/register", userData),
};

export const dashboardAPI = {
  getData: () => api.get<DashboardData>("/dashboard"),
};

export const testsAPI = {
  getTests: () => api.get<TestResult[]>("/tests"),

  submitTest: (
    testData: Omit<TestResult, "_id" | "userId" | "date" | "status">
  ) => api.post<TestResult>("/tests", testData),
};

export const reportsAPI = {
  generateReport: (params: {
    startDate?: string;
    endDate?: string;
    reportType: string;
  }) => api.post("/reports", params),
};

export default api;
