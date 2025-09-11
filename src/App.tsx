import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import "./App.css";
import type { User } from "./types";
import Dashboard from "./components/Dashboard";
import Register from "./components/Register";
import Login from "./components/Login";
import Navbar from "./components/Navbar";
import Analysis from "./components/Analysis";
import NewTestModal from "./components/NewTestModal";
import Reports from "./components/Reports";

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [showRegister, setShowRegister] = useState(false);
  const [showNewTestModal, setShowNewTestModal] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLoginSuccess = () => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  if (!user) {
    return (
      <div className="App">
        {showRegister ? (
          <Register
            onSwitchToLogin={() => setShowRegister(false)}
            onRegisterSuccess={handleLoginSuccess}
          />
        ) : (
          <Login
            onSwitchToRegister={() => setShowRegister(true)}
            onLoginSuccess={handleLoginSuccess}
          />
        )}
      </div>
    );
  }

  return (
    <Router>
      <div className="App">
        <Navbar user={user} onLogout={handleLogout} />
        <div className="container mt-4">
          <Routes>
            <Route
              path="/"
              element={
                <Dashboard onNewTest={() => setShowNewTestModal(true)} />
              }
            />
            <Route path="/analysis" element={<Analysis />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
        {showNewTestModal && (
          <NewTestModal
            onClose={() => setShowNewTestModal(false)}
            onTestSubmitted={() => window.location.reload()}
          />
        )}
      </div>
    </Router>
  );
};

export default App;
