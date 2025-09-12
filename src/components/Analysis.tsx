import React, { useState, useEffect } from "react";
import { testsAPI } from "../services/api";
import type { TestResult } from "../types";

import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
} from "chart.js";
import { Pie, Line } from "react-chartjs-2";

// Register chart.js components
ChartJS.register(
  Title,
  Tooltip,
  Legend,
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement
);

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

  const normalTests = tests.filter((t) => t.status === "normal").length;
  const warningTests = tests.filter((t) => t.status === "warning").length;
  const failureTests = tests.filter((t) => t.status === "failure").length;

  const pieData = {
    labels: ["Normal", "Warning", "Failure"],
    datasets: [
      {
        data: [normalTests, warningTests, failureTests],
        backgroundColor: ["#28a745", "#ffc107", "#dc3545"],
        borderColor: "#fff",
        borderWidth: 2,
      },
    ],
  };

  const lineData = {
    labels: tests.map((t) => new Date(t.date).toLocaleDateString()),
    datasets: [
      {
        label: "Pressure (PSI)",
        data: tests.map((t) => t.pressure),
        borderColor: "#007bff",
        backgroundColor: "rgba(0,123,255,0.2)",
        tension: 0,
      },
      {
        label: "Temperature (°C)",
        data: tests.map((t) => t.temperature),
        borderColor: "#fd7e14",
        backgroundColor: "rgba(253,126,20,0.2)",
        tension: 0,
      },
    ],
  };

  return (
    <div>
      <h2 className="mb-4">Brake System Analysis</h2>

      <div className="row mt-4">
        <div className="col-md-6">
          <div className="card">
            <div className="card-header">
              <h5>Status Distribution (Chart)</h5>
            </div>
            <div className="card-body pieData">
              <Pie data={pieData} />
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card">
            <div className="card-header">
              <h5>Pressure & Temperature Over Time</h5>
            </div>
            <div className="card-body">
              <Line
                data={lineData}
                options={{
                  responsive: true,
                  plugins: {
                    legend: { position: "top" },
                  },
                  animation: {
                    duration: 2000,
                    easing: "easeInOutSine",
                  },
                }}
              />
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
