import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import FileUpload from './components/FileUpload';
import ValidationResults from './components/ValidationResults';
import SingleEmailValidator from './components/SingleEmailValidator';
import Header from './components/Header';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [validationResults, setValidationResults] = useState(null);
  const [isValidating, setIsValidating] = useState(false);
  const [activeTab, setActiveTab] = useState('bulk'); // 'bulk' or 'single'

  const handleValidationComplete = (results) => {
    setValidationResults(results);
    setIsValidating(false);
    toast.success('Validation completed successfully!');
  };

  const handleValidationStart = () => {
    setIsValidating(true);
    setValidationResults(null);
  };

  const handleValidationError = (error) => {
    setIsValidating(false);
    toast.error(error || 'Validation failed. Please try again.');
  };

  const handleReset = () => {
    setValidationResults(null);
    setIsValidating(false);
  };

  return (
    <div className="App">
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
      
      <Header />

      <main className="main-content">
        <div className="container">
          {/* Tab Switcher */}
          <div className="tab-switcher">
            <button
              className={`tab-button ${activeTab === 'bulk' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('bulk');
                handleReset();
              }}
            >
              Bulk Validation
            </button>
            <button
              className={`tab-button ${activeTab === 'single' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('single');
                handleReset();
              }}
            >
              Single Email
            </button>
          </div>

          {/* Bulk Validation Tab */}
          {activeTab === 'bulk' && (
            <>
              {!validationResults && !isValidating && (
                <FileUpload
                  onValidationStart={handleValidationStart}
                  onValidationComplete={handleValidationComplete}
                  onValidationError={handleValidationError}
                />
              )}

              {isValidating && (
                <div className="loading-container">
                  <div className="spinner"></div>
                  <h2>Validating Emails...</h2>
                  <p>This may take a few moments for large files</p>
                </div>
              )}

              {validationResults && !isValidating && (
                <ValidationResults
                  results={validationResults}
                  onReset={handleReset}
                />
              )}
            </>
          )}

          {/* Single Email Validation Tab */}
          {activeTab === 'single' && (
            <SingleEmailValidator />
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
