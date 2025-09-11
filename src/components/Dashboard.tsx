import React, { useState, useEffect } from "react";
import { dashboardAPI, testsAPI } from "../services/api";
import type { DashboardData, TestResult } from "../types";

interface DashboardProps {
  onNewTest: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNewTest }) => {
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(
    null
  );
  const [tests, setTests] = useState<TestResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDashboardData();
    fetchTests();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await dashboardAPI.getData();
      setDashboardData(response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to fetch dashboard data");
    }
  };

  const fetchTests = async () => {
    try {
      const response = await testsAPI.getTests();
      setTests(response.data);
      setLoading(false);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to fetch tests");
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center mt-5">Loading...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div>
      <h2 className="mb-4">Dashboard</h2>

      <div className="row">
        <div className="col-md-3">
          <div className="dashboard-stat stat-1">
            <h3>{dashboardData?.totalTests || 0}</h3>
            <p>Total Tests Today</p>
          </div>
        </div>
        <div className="col-md-3">
          <div className="dashboard-stat stat-2">
            <h3>{dashboardData?.normalResults || 0}</h3>
            <p>Normal Results</p>
          </div>
        </div>
        <div className="col-md-3">
          <div className="dashboard-stat stat-3">
            <h3>{dashboardData?.potentialFailures || 0}</h3>
            <p>Potential Failures</p>
          </div>
        </div>
        <div className="col-md-3">
          <div className="dashboard-stat stat-4">
            <h3>{dashboardData?.accuracyRate || 0}%</h3>
            <p>Accuracy Rate</p>
          </div>
        </div>
      </div>

      <div className="row mt-4">
        <div className="col-md-8">
          <div className="card">
            <div className="card-header d-flex justify-content-between align-items-center">
              <h5>Recent Brake Tests</h5>
              <div>
                <button
                  className="btn btn-sm btn-primary me-2"
                  onClick={fetchTests}
                >
                  Refresh
                </button>
                <button className="btn btn-sm btn-success" onClick={onNewTest}>
                  New Test
                </button>
              </div>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Vehicle ID</th>
                      <th>Test Date</th>
                      <th>Pressure (PSI)</th>
                      <th>Temperature (°C)</th>
                      <th>Speed (km/h)</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tests.map((test) => (
                      <tr key={test._id}>
                        <td>{test.vehicleId}</td>
                        <td>{new Date(test.date).toLocaleDateString()}</td>
                        <td>{test.pressure}</td>
                        <td>{test.temperature}</td>
                        <td>{test.speed}</td>
                        <td>
                          <span
                            className={`badge ${
                              test.status === "normal"
                                ? "bg-success"
                                : test.status === "warning"
                                ? "bg-warning"
                                : "bg-danger"
                            }`}
                          >
                            {test.status.charAt(0).toUpperCase() +
                              test.status.slice(1)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card">
            <div className="card-header">
              <h5>Quick Actions</h5>
            </div>
            <div className="card-body">
              <div className="d-grid gap-2">
                <button
                  className="btn btn-primary"
                  type="button"
                  onClick={onNewTest}
                >
                  New Brake Test
                </button>
                <a href="/reports" className="btn btn-info">
                  Generate Report
                </a>
                <a href="/analysis" className="btn btn-warning">
                  View Analysis
                </a>
              </div>
            </div>
          </div>

          <div className="card mt-4">
            <div className="card-header">
              <h5>System Status</h5>
            </div>
            <div className="card-body">
              <div className="mb-3">
                <strong>Sensor Connection:</strong>
                <span className="badge bg-success">Connected</span>
              </div>
              <div className="mb-3">
                <strong>Database Status:</strong>
                <span className="badge bg-success">Online</span>
              </div>
              <div className="mb-3">
                <strong>Last Calibration:</strong>
                <span>10/10/2023</span>
              </div>
              <div className="mb-3">
                <strong>Uptime:</strong>
                <span>99.2%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
