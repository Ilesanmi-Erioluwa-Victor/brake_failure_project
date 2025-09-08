import React from "react";
import type { AlertLevel, BrakeTest } from "../App";

interface TestHistoryProps {
  tests: BrakeTest[];
}

const TestHistory: React.FC<TestHistoryProps> = ({ tests }) => {
  const getStatusBadge = (status: AlertLevel) => {
    switch (status) {
      case "normal":
        return "badge-normal";
      case "warning":
        return "badge-warning";
      case "danger":
        return "badge-danger";
      default:
        return "badge-normal";
    }
  };

  return (
    <div className="card">
      <h2>Recent Brake Tests</h2>
      <table className="history-table">
        <thead>
          <tr>
            <th>Vehicle ID</th>
            <th>Test Date</th>
            <th>Front Pressure</th>
            <th>Rear Pressure</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {tests.map((test) => (
            <tr key={test.id}>
              <td>{test.vehicleId}</td>
              <td>{test.testDate}</td>
              <td>{test.frontPressure}%</td>
              <td>{test.rearPressure}%</td>
              <td>
                <span className={`status-badge ${getStatusBadge(test.status)}`}>
                  {test.status.charAt(0).toUpperCase() + test.status.slice(1)}
                </span>
              </td>
              <td>
                <button className="btn btn-primary">Details</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TestHistory;
