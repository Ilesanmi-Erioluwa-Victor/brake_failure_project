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

export interface ReportParams {
  startDate?: string;
  endDate?: string;
  reportType: string;
}

export interface SummaryReport {
  totalTests: number;
  normalTests: number;
  warningTests: number;
  failureTests: number;
  successRate: number;
}

export interface DailyReport {
  [key: string]: {
    total: number;
    normal: number;
    warning: number;
    failure: number;
  };
}

export interface VehicleReport {
  [key: string]: {
    total: number;
    normal: number;
    warning: number;
    failure: number;
  };
}

export interface StatisticsReport {
  pressure: {
    min: number;
    max: number;
    avg: string;
  };
  temperature: {
    min: number;
    max: number;
    avg: string;
  };
  speed: {
    min: number;
    max: number;
    avg: string;
  };
}
