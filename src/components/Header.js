import React from 'react';
import { FaEnvelope, FaCheckCircle } from 'react-icons/fa';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <FaEnvelope className="logo-icon" />
          <h1>Email Validator</h1>
        </div>
        <div className="header-description">
          <FaCheckCircle className="check-icon" />
          <p>Validate thousands of emails instantly</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
