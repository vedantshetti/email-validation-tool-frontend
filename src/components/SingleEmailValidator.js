import React, { useState } from 'react';
import { FaEnvelope, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import { emailAPI } from '../services/api';
import { toast } from 'react-toastify';
import './SingleEmailValidator.css';

const SingleEmailValidator = () => {
  const [email, setEmail] = useState('');
  const [result, setResult] = useState(null);
  const [isValidating, setIsValidating] = useState(false);

  const handleValidate = async (e) => {
    e.preventDefault();
    
    if (!email.trim()) {
      toast.error('Please enter an email address');
      return;
    }

    setIsValidating(true);
    setResult(null);

    try {
      const response = await emailAPI.validateSingle(email);
      setResult(response.result);
      
      if (response.result.isValid) {
        toast.success('Email is valid!');
      } else {
        toast.warning('Email is invalid');
      }
    } catch (error) {
      toast.error(error || 'Failed to validate email');
    } finally {
      setIsValidating(false);
    }
  };

  const handleReset = () => {
    setEmail('');
    setResult(null);
  };

  return (
    <div className="single-validator-container">
      <div className="single-validator-card">
        <h2>Single Email Validation</h2>
        <p className="validator-subtitle">
          Quickly validate a single email address
        </p>

        <form onSubmit={handleValidate} className="validator-form">
          <div className="input-group">
            <FaEnvelope className="input-icon" />
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email address"
              className="email-input"
              disabled={isValidating}
            />
          </div>

          <div className="form-buttons">
            <button
              type="submit"
              className="validate-single-btn"
              disabled={isValidating || !email.trim()}
            >
              {isValidating ? 'Validating...' : 'Validate Email'}
            </button>
            {(email || result) && (
              <button
                type="button"
                className="clear-btn"
                onClick={handleReset}
                disabled={isValidating}
              >
                Clear
              </button>
            )}
          </div>
        </form>

        {result && (
          <div className={`single-result ${result.isValid ? 'valid' : 'invalid'}`}>
            <div className="result-header">
              {result.isValid ? (
                <FaCheckCircle className="result-icon valid-icon" />
              ) : (
                <FaTimesCircle className="result-icon invalid-icon" />
              )}
              <h3>{result.isValid ? 'Valid Email' : 'Invalid Email'}</h3>
            </div>

            <div className="result-details">
              <div className="detail-item">
                <span className="detail-label">Email:</span>
                <span className="detail-value">{result.email}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Format Valid:</span>
                <span className={`detail-badge ${result.formatValid ? 'badge-success' : 'badge-error'}`}>
                  {result.formatValid ? 'Yes' : 'No'}
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Domain Valid:</span>
                <span className={`detail-badge ${result.domainValid ? 'badge-success' : 'badge-error'}`}>
                  {result.domainValid ? 'Yes' : 'No'}
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Validation Date:</span>
                <span className="detail-value">
                  {new Date(result.validationDate).toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        )}

        <div className="info-box">
          <h4>What we check:</h4>
          <ul>
            <li>Email format and syntax</li>
            <li>Domain existence and MX records</li>
            <li>Common typos and errors</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SingleEmailValidator;
