import React, { useState, useEffect } from "react";
import { testsAPI } from "../services/api";
import type { TestResult } from "../types";

const Analysis: React.FC = () => {
  const [tests, setTests] = useState<TestResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchTests();
  }, []);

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

  // Calculate statistics
  const totalTests = tests.length;
  const normalTests = tests.filter((t) => t.status === "normal").length;
  const warningTests = tests.filter((t) => t.status === "warning").length;
  const failureTests = tests.filter((t) => t.status === "failure").length;

  const avgPressure =
    totalTests > 0
      ? (
          tests.reduce((sum, test) => sum + test.pressure, 0) / totalTests
        ).toFixed(2)
      : "0";

  return (
    <div>
      <h2 className="mb-4">Brake System Analysis</h2>

      <div className="row">
        <div className="col-md-6">
          <div className="card">
            <div className="card-header">
              <h5>Test Results Distribution</h5>
            </div>
            <div className="card-body">
              <div className="progress mb-3" style={{ height: "30px" }}>
                <div
                  className="progress-bar bg-success"
                  style={{ width: `${(normalTests / totalTests) * 100}%` }}
                >
                  Normal: {normalTests}
                </div>
                <div
                  className="progress-bar bg-warning"
                  style={{ width: `${(warningTests / totalTests) * 100}%` }}
                >
                  Warning: {warningTests}
                </div>
                <div
                  className="progress-bar bg-danger"
                  style={{ width: `${(failureTests / totalTests) * 100}%` }}
                >
                  Failure: {failureTests}
                </div>
              </div>

              <ul className="list-group">
                <li className="list-group-item d-flex justify-content-between align-items-center">
                  Total Tests
                  <span className="badge bg-primary rounded-pill">
                    {totalTests}
                  </span>
                </li>
                <li className="list-group-item d-flex justify-content-between align-items-center">
                  Normal Results
                  <span className="badge bg-success rounded-pill">
                    {normalTests}
                  </span>
                </li>
                <li className="list-group-item d-flex justify-content-between align-items-center">
                  Warning Results
                  <span className="badge bg-warning rounded-pill">
                    {warningTests}
                  </span>
                </li>
                <li className="list-group-item d-flex justify-content-between align-items-center">
                  Failure Results
                  <span className="badge bg-danger rounded-pill">
                    {failureTests}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card">
            <div className="card-header">
              <h5>Performance Metrics</h5>
            </div>
            <div className="card-body">
              <ul className="list-group">
                <li className="list-group-item d-flex justify-content-between align-items-center">
                  Average Pressure
                  <span className="badge bg-primary rounded-pill">
                    {avgPressure} PSI
                  </span>
                </li>
                <li className="list-group-item d-flex justify-content-between align-items-center">
                  Success Rate
                  <span className="badge bg-primary rounded-pill">
                    {totalTests > 0
                      ? Math.round((normalTests / totalTests) * 100)
                      : 0}
                    %
                  </span>
                </li>
                <li className="list-group-item d-flex justify-content-between align-items-center">
                  Failure Rate
                  <span className="badge bg-primary rounded-pill">
                    {totalTests > 0
                      ? Math.round((failureTests / totalTests) * 100)
                      : 0}
                    %
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="row mt-4">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h5>Recent Test Results</h5>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Vehicle ID</th>
                      <th>Date</th>
                      <th>Pressure</th>
                      <th>Temperature</th>
                      <th>Speed</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tests.map((test) => (
                      <tr key={test._id}>
                        <td>{test.vehicleId}</td>
                        <td>{new Date(test.date).toLocaleDateString()}</td>
                        <td>{test.pressure} PSI</td>
                        <td>{test.temperature}°C</td>
                        <td>{test.speed} km/h</td>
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
      </div>
    </div>
  );
};

export default Analysis;
