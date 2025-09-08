import { useState } from "react";
import Dashboard from "./components/Dashboard";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import "./App.css";
import Footer from "./components/Footer";

export type SystemStatus = "operational" | "degraded" | "failed";
export type AlertLevel = "normal" | "warning" | "danger";

export interface BrakeTest {
  id: number;
  vehicleId: string;
  testDate: string;
  frontPressure: number;
  rearPressure: number;
  status: AlertLevel;
}

export interface SystemState {
  status: SystemStatus;
  alerts: number;
  failures: number;
  currentView: string;
  tests: BrakeTest[];
}

function App() {
  const [systemState, setSystemState] = useState<SystemState>({
    status: "operational",
    alerts: 2,
    failures: 1,
    currentView: "dashboard",
    tests: [
      {
        id: 1,
        vehicleId: "VH2023070",
        testDate: "Jul 10, 2023",
        frontPressure: 72.5,
        rearPressure: 38.2,
        status: "danger",
      },
      {
        id: 2,
        vehicleId: "VH2023069",
        testDate: "Jul 10, 2023",
        frontPressure: 85.1,
        rearPressure: 82.3,
        status: "normal",
      },
      {
        id: 3,
        vehicleId: "VH2023068",
        testDate: "Jul 9, 2023",
        frontPressure: 78.9,
        rearPressure: 45.6,
        status: "warning",
      },
      {
        id: 4,
        vehicleId: "VH2023067",
        testDate: "Jul 9, 2023",
        frontPressure: 92.3,
        rearPressure: 89.7,
        status: "normal",
      },
    ],
  });

  const setCurrentView = (view: string) => {
    setSystemState((prev) => ({ ...prev, currentView: view }));
  };

  return (
    <div className="App">
      <Header />
      <div className="container">
        <div className="dashboard">
          <Sidebar
            currentView={systemState.currentView}
            setCurrentView={setCurrentView}
          />
          <Dashboard
            systemStatus={systemState.status}
            alerts={systemState.alerts}
            failures={systemState.failures}
            tests={systemState.tests}
          />
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default App;
