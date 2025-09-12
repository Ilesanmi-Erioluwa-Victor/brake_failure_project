import React, { useState } from "react";

import { reportsAPI } from "../services/api";
import type {
  DailyReport,
  ReportParams,
  StatisticsReport,
  SummaryReport,
  TestResult,
  VehicleReport,
} from "../types";

const Reports: React.FC = () => {
  const [reportParams, setReportParams] = useState<ReportParams>({
    startDate: "",
    endDate: "",
    reportType: "summary",
  });
  const [reportData, setReportData] = useState<
    | SummaryReport
    | TestResult[]
    | DailyReport
    | VehicleReport
    | StatisticsReport
    | null
  >(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await reportsAPI.generateReport(reportParams);
      setReportData(response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to generate report");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setReportParams({
      ...reportParams,
      [e.target.name]: e.target.value,
    });
  };

  const renderReport = () => {
    if (!reportData) return null;

    switch (reportParams.reportType) {
      case "summary":
        const summaryData = reportData as SummaryReport;
        return (
          <div>
            <h5>Summary Report</h5>
            <ul className="list-group">
              <li className="list-group-item">
                Total Tests: {summaryData.totalTests ?? 0}
              </li>
              <li className="list-group-item">
                Normal Tests: {summaryData.normalTests ?? 0}
              </li>
              <li className="list-group-item">
                Warning Tests: {summaryData.warningTests ?? 0}
              </li>
              <li className="list-group-item">
                Failure Tests: {summaryData.failureTests ?? 0}
              </li>
              <li className="list-group-item">
                Success Rate: {summaryData.successRate ?? 0}%
              </li>
            </ul>
          </div>
        );

      case "detailed":
        const detailedData = reportData as TestResult[];
        return (
          <div>
            <h5>Detailed Report</h5>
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
                  {Array.isArray(detailedData) && detailedData.length > 0 ? (
                    detailedData.map((test) => (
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
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6}>No detailed report data available.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        );

      case "daily":
        const dailyData = reportData as DailyReport;
        return (
          <div>
            <h5>Daily Report</h5>
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Total Tests</th>
                    <th>Normal</th>
                    <th>Warning</th>
                    <th>Failure</th>
                  </tr>
                </thead>
                <tbody>
                  {dailyData && Object.keys(dailyData).length > 0 ? (
                    Object.entries(dailyData).map(([date, data]) => (
                      <tr key={date}>
                        <td>{date}</td>
                        <td>{data.total}</td>
                        <td>{data.normal}</td>
                        <td>{data.warning}</td>
                        <td>{data.failure}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5}>No daily report data available.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        );

      case "vehicle":
        const vehicleData = reportData as VehicleReport;
        return (
          <div>
            <h5>Vehicle Report</h5>
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Vehicle ID</th>
                    <th>Total Tests</th>
                    <th>Normal</th>
                    <th>Warning</th>
                    <th>Failure</th>
                  </tr>
                </thead>
                <tbody>
                  {vehicleData && Object.keys(vehicleData).length > 0 ? (
                    Object.entries(vehicleData).map(([vehicleId, data]) => (
                      <tr key={vehicleId}>
                        <td>{vehicleId}</td>
                        <td>{data.total}</td>
                        <td>{data.normal}</td>
                        <td>{data.warning}</td>
                        <td>{data.failure}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5}>No vehicle report data available.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        );

      case "statistics":
        const statisticsData = reportData as StatisticsReport;
        return (
          <div>
            <h5>Statistics Report</h5>
            {statisticsData && statisticsData.pressure ? (
              <div className="row">
                <div className="col-md-4">
                  <div className="card">
                    <div className="card-header">
                      <h6>Pressure Statistics (PSI)</h6>
                    </div>
                    <div className="card-body">
                      <ul className="list-group">
                        <li className="list-group-item">
                          Min: {statisticsData.pressure.min}
                        </li>
                        <li className="list-group-item">
                          Max: {statisticsData.pressure.max}
                        </li>
                        <li className="list-group-item">
                          Avg: {statisticsData.pressure.avg}
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="card">
                    <div className="card-header">
                      <h6>Temperature Statistics (°C)</h6>
                    </div>
                    <div className="card-body">
                      <ul className="list-group">
                        <li className="list-group-item">
                          Min: {statisticsData.temperature.min}
                        </li>
                        <li className="list-group-item">
                          Max: {statisticsData.temperature.max}
                        </li>
                        <li className="list-group-item">
                          Avg: {statisticsData.temperature.avg}
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="card">
                    <div className="card-header">
                      <h6>Speed Statistics (km/h)</h6>
                    </div>
                    <div className="card-body">
                      <ul className="list-group">
                        <li className="list-group-item">
                          Min: {statisticsData.speed.min}
                        </li>
                        <li className="list-group-item">
                          Max: {statisticsData.speed.max}
                        </li>
                        <li className="list-group-item">
                          Avg: {statisticsData.speed.avg}
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div>No statistics data available.</div>
            )}
          </div>
        );

      default:
        return <pre>{JSON.stringify(reportData, null, 2)}</pre>;
    }
  };

  return (
    <div>
      <h2 className="mb-4">System Reports</h2>

      <div className="row mb-4">
        <div className="col-md-12">
          <div className="card">
            <div className="card-header">
              <h5>Generate Custom Report</h5>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-3">
                    <label htmlFor="startDate" className="form-label">
                      Start Date
                    </label>
                    <input
                      type="date"
                      className="form-control"
                      id="startDate"
                      name="startDate"
                      value={reportParams.startDate}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-md-3">
                    <label htmlFor="endDate" className="form-label">
                      End Date
                    </label>
                    <input
                      type="date"
                      className="form-control"
                      id="endDate"
                      name="endDate"
                      value={reportParams.endDate}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-md-3">
                    <label htmlFor="reportType" className="form-label">
                      Report Type
                    </label>
                    <select
                      className="form-select"
                      id="reportType"
                      name="reportType"
                      value={reportParams.reportType}
                      onChange={handleChange}
                    >
                      <option value="summary">Summary Report</option>
                      <option value="detailed">Detailed Report</option>
                      <option value="daily">Daily Report</option>
                      <option value="vehicle">Vehicle Report</option>
                      <option value="statistics">Statistics</option>
                    </select>
                  </div>
                  <div className="col-md-3">
                    <label className="form-label">&nbsp;</label>
                    <button
                      type="submit"
                      className="btn btn-primary form-control"
                      disabled={loading}
                    >
                      {loading ? "Generating..." : "Generate Report"}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {reportData && (
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-header">
                <h5>Report Results</h5>
              </div>
              <div className="card-body">{renderReport()}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reports;
