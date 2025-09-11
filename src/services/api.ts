import axios from "axios";
import type {
  LoginCredentials,
  RegisterData,
  TestResult,
  DashboardData,
  ReportParams,
  SummaryReport,
  DailyReport,
  VehicleReport,
  StatisticsReport,
  User,
} from "../types";


const api = axios.create({
  baseURL: "https://brake-failure-project-backend.onrender.com/api",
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
      window.location.href = "/";
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (credentials: LoginCredentials) =>
    api.post<{ token: string; user: User }>("/auth/login", credentials),

  register: (userData: Omit<RegisterData, "confirmPassword">) =>
    api.post<{ success: boolean; message: string }>("/auth/register", userData),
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
  generateReport: (params: ReportParams) =>
    api.post<
      | SummaryReport
      | TestResult[]
      | DailyReport
      | VehicleReport
      | StatisticsReport
    >("/reports", params),
};

export default api;
