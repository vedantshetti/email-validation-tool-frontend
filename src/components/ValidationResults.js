import React from 'react';
import { FaDownload, FaCheckCircle, FaTimesCircle, FaChartPie } from 'react-icons/fa';
import { emailAPI } from '../services/api';
import './ValidationResults.css';

const ValidationResults = ({ results, onReset }) => {
  const { statistics, downloadUrl, fileName } = results;

  const handleDownload = () => {
    const fullUrl = emailAPI.downloadResults(fileName);
    window.open(fullUrl, '_blank');
  };

  return (
    <div className="results-container">
      <div className="results-card">
        <div className="results-header">
          <FaCheckCircle className="success-icon" />
          <h2>Validation Complete!</h2>
        </div>

        <div className="statistics-grid">
          <div className="stat-card total">
            <FaChartPie className="stat-icon" />
            <div className="stat-content">
              <h3>{statistics.total}</h3>
              <p>Total Emails</p>
            </div>
          </div>

          <div className="stat-card valid">
            <FaCheckCircle className="stat-icon" />
            <div className="stat-content">
              <h3>{statistics.valid}</h3>
              <p>Valid Emails</p>
            </div>
          </div>

          <div className="stat-card invalid">
            <FaTimesCircle className="stat-icon" />
            <div className="stat-content">
              <h3>{statistics.invalid}</h3>
              <p>Invalid Emails</p>
            </div>
          </div>

          <div className="stat-card percentage">
            <div className="percentage-circle">
              <span>{statistics.validPercentage}%</span>
            </div>
            <div className="stat-content">
              <p>Success Rate</p>
            </div>
          </div>
        </div>

        <div className="breakdown">
          <h3>Breakdown</h3>
          <div className="breakdown-items">
            <div className="breakdown-item">
              <span className="breakdown-label">Invalid Format:</span>
              <span className="breakdown-value">{statistics.invalidFormat}</span>
            </div>
            <div className="breakdown-item">
              <span className="breakdown-label">Invalid Domain:</span>
              <span className="breakdown-value">{statistics.invalidDomain}</span>
            </div>
          </div>
        </div>

        <div className="progress-visual">
          <div className="progress-bar-visual">
            <div
              className="progress-segment valid-segment"
              style={{
                width: `${(statistics.valid / statistics.total) * 100}%`
              }}
            ></div>
            <div
              className="progress-segment invalid-segment"
              style={{
                width: `${(statistics.invalid / statistics.total) * 100}%`
              }}
            ></div>
          </div>
          <div className="progress-labels">
            <span className="label-valid">Valid ({statistics.valid})</span>
            <span className="label-invalid">Invalid ({statistics.invalid})</span>
          </div>
        </div>

        <div className="action-buttons">
          <button className="download-btn" onClick={handleDownload}>
            <FaDownload />
            Download Results
          </button>
          <button className="reset-btn" onClick={onReset}>
            Validate Another File
          </button>
        </div>
      </div>
    </div>
  );
};

export default ValidationResults;
