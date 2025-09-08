import React from "react";

const Header: React.FC = () => {
  return (
    <header>
      <div className="container">
        <div className="logo-container">
          <div className="logo">
            <i className="fas fa-car-brake"></i>
            <div className="logo-text">
              <h1>Brake Failure Detection System</h1>
              <p>
                Automotive Engineering Department - Delta State Polytechnic,
                Oghara-Otefe
              </p>
            </div>
          </div>
          <ul className="nav">
            <li>
              <a href="#">
                <i className="fas fa-home"></i> Home
              </a>
            </li>
            <li>
              <a href="#">
                <i className="fas fa-user"></i> Admin
              </a>
            </li>
            <li>
              <a href="#">
                <i className="fas fa-sign-out-alt"></i> Logout
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
};

export default Header;
