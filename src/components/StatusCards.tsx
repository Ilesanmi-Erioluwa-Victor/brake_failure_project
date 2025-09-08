import React from "react";
import type { SystemStatus } from "../App";

interface StatusCardsProps {
  systemStatus: SystemStatus;
  alerts: number;
  failures: number;
}

interface StatusIcon {
  icon: string;
  statusClass: string;
}

const StatusCards: React.FC<StatusCardsProps> = ({
  systemStatus,
  alerts,
  failures,
}) => {
  const getStatusIcon = (type: string): StatusIcon => {
    switch (type) {
      case "system":
        return systemStatus === "operational"
          ? { icon: "check-circle", statusClass: "normal" }
          : { icon: "times-circle", statusClass: "danger" };
      case "alerts":
        return alerts > 0
          ? { icon: "exclamation-triangle", statusClass: "warning" }
          : { icon: "check-circle", statusClass: "normal" };
      case "failures":
        return failures > 0
          ? { icon: "times-circle", statusClass: "danger" }
          : { icon: "check-circle", statusClass: "normal" };
      default:
        return { icon: "question-circle", statusClass: "gray" };
    }
  };

  const systemIcon = getStatusIcon("system");
  const alertsIcon = getStatusIcon("alerts");
  const failuresIcon = getStatusIcon("failures");

  const getStatusText = (status: SystemStatus): string => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  return (
    <div className="status-cards">
      <div className="card status-card">
        <i
          className={`fas fa-${systemIcon.icon} ${systemIcon.statusClass}`}
        ></i>
        <h3>System Status</h3>
        <p className={systemIcon.statusClass}>{getStatusText(systemStatus)}</p>
      </div>
      <div className="card status-card">
        <i
          className={`fas fa-${alertsIcon.icon} ${alertsIcon.statusClass}`}
        ></i>
        <h3>Current Alerts</h3>
        <p className={alertsIcon.statusClass}>
          {alerts} Warning{alerts !== 1 ? "s" : ""}
        </p>
      </div>
      <div className="card status-card">
        <i
          className={`fas fa-${failuresIcon.icon} ${failuresIcon.statusClass}`}
        ></i>
        <h3>Critical Failures</h3>
        <p className={failuresIcon.statusClass}>{failures} Detected</p>
      </div>
    </div>
  );
};

export default StatusCards;
