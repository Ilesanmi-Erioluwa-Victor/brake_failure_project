export interface User {
  id: string;
  name: string;
  email: string;
}

export interface TestResult {
  _id: string;
  vehicleId: string;
  pressure: number;
  temperature: number;
  speed: number;
  status: "normal" | "warning" | "failure";
  date: string;
  userId: string;
}

export interface DashboardData {
  totalTests: number;
  normalResults: number;
  potentialFailures: number;
  accuracyRate: number;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}
