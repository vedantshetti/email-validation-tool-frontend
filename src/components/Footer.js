import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>&copy; {new Date().getFullYear()} Email Validation Tool. All rights reserved.</p>
        <p className="footer-note">Supports Excel files with up to 10,000+ emails</p>
      </div>
    </footer>
  );
};

export default Footer;
