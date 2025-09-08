import type { BrakeTest, SystemStatus } from "../App";
import BrakeGauges from "./BrakeGauges";
import Controls from "./Controls";
import PressureChart from "./PressureChart";
import StatusCards from "./StatusCards";
import TestHistory from "./TestHistory";

interface DashboardProps {
  systemStatus: SystemStatus;
  alerts: number;
  failures: number;
  tests: BrakeTest[];
}

const Dashboard: React.FC<DashboardProps> = ({
  systemStatus,
  alerts,
  failures,
  tests,
}) => {
  return (
    <div className="main-content">
      <StatusCards
        systemStatus={systemStatus}
        alerts={alerts}
        failures={failures}
      />
      <PressureChart />
      <BrakeGauges />
      <TestHistory tests={tests} />
      <Controls />
    </div>
  );
};

export default Dashboard;
