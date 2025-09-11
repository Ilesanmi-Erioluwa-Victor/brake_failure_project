import React, { useState } from "react";
import { testsAPI } from "../services/api";

interface NewTestModalProps {
  onClose: () => void;
  onTestSubmitted: () => void;
}

const NewTestModal: React.FC<NewTestModalProps> = ({
  onClose,
  onTestSubmitted,
}) => {
  const [testData, setTestData] = useState({
    vehicleId: "",
    pressure: "",
    temperature: "",
    speed: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await testsAPI.submitTest({
        ...testData,
        pressure: parseFloat(testData.pressure),
        temperature: parseFloat(testData.temperature),
        speed: parseFloat(testData.speed),
      });
      onTestSubmitted();
      onClose();
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to submit test");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTestData({
      ...testData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div
      className="modal fade show"
      style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">New Brake Test</h5>
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
            ></button>
          </div>
          <div className="modal-body">
            {error && <div className="alert alert-danger">{error}</div>}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="vehicleId" className="form-label">
                  Vehicle ID
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="vehicleId"
                  name="vehicleId"
                  value={testData.vehicleId}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label htmlFor="pressure" className="form-label">
                  Brake Pressure (PSI)
                </label>
                <input
                  type="number"
                  step="0.1"
                  className="form-control"
                  id="pressure"
                  name="pressure"
                  value={testData.pressure}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label htmlFor="temperature" className="form-label">
                  Temperature (°C)
                </label>
                <input
                  type="number"
                  className="form-control"
                  id="temperature"
                  name="temperature"
                  value={testData.temperature}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label htmlFor="speed" className="form-label">
                  Vehicle Speed (km/h)
                </label>
                <input
                  type="number"
                  className="form-control"
                  id="speed"
                  name="speed"
                  value={testData.speed}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={onClose}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading ? "Submitting..." : "Submit Test"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewTestModal;
