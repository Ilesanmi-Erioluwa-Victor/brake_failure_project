import React from "react";

interface SidebarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
}

interface MenuItem {
  id: string;
  label: string;
  icon: string;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView }) => {
  const menuItems: MenuItem[] = [
    { id: "dashboard", label: "Dashboard", icon: "tachometer-alt" },
    { id: "vehicles", label: "Vehicle Management", icon: "car-side" },
    { id: "config", label: "System Configuration", icon: "cogs" },
    { id: "reports", label: "Reports & Analytics", icon: "chart-bar" },
    { id: "history", label: "Historical Data", icon: "history" },
    { id: "alerts", label: "Alerts & Notifications", icon: "bell" },
    { id: "maintenance", label: "Maintenance", icon: "tools" },
    { id: "help", label: "Help & Support", icon: "question-circle" },
  ];

  return (
    <div className="sidebar">
      <ul className="sidebar-menu">
        {menuItems.map((item) => (
          <li key={item.id}>
            <a
              href="#"
              className={currentView === item.id ? "active" : ""}
              onClick={(e) => {
                e.preventDefault();
                setCurrentView(item.id);
              }}
            >
              <i className={`fas fa-${item.icon}`}></i> {item.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;
