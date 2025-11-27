import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { FaCloudUploadAlt, FaFileExcel } from 'react-icons/fa';
import { emailAPI } from '../services/api';
import './FileUpload.css';

const FileUpload = ({ onValidationStart, onValidationComplete, onValidationError }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);

  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      setSelectedFile(acceptedFiles[0]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'application/vnd.ms-excel': ['.xls'],
      'text/csv': ['.csv']
    },
    maxFiles: 1,
    maxSize: 10485760 // 10MB
  });

  const handleUpload = async () => {
    if (!selectedFile) return;

    setIsUploading(true);
    onValidationStart();

    try {
      const results = await emailAPI.uploadAndValidate(
        selectedFile,
        (progress) => setUploadProgress(progress)
      );
      onValidationComplete(results);
      setSelectedFile(null);
      setUploadProgress(0);
    } catch (error) {
      onValidationError(error);
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setUploadProgress(0);
  };

  return (
    <div className="file-upload-container">
      <div className="upload-card">
        <h2>Upload Excel File</h2>
        <p className="upload-subtitle">
          Upload an Excel file containing email addresses for bulk validation
        </p>

        <div
          {...getRootProps()}
          className={`dropzone ${isDragActive ? 'active' : ''} ${selectedFile ? 'has-file' : ''}`}
        >
          <input {...getInputProps()} />
          {!selectedFile ? (
            <>
              <FaCloudUploadAlt className="upload-icon" />
              {isDragActive ? (
                <p>Drop the file here...</p>
              ) : (
                <>
                  <p className="dropzone-text">
                    Drag & drop an Excel file here, or click to select
                  </p>
                  <p className="dropzone-hint">
                    Supports: .xlsx, .xls, .csv (Max 10MB)
                  </p>
                </>
              )}
            </>
          ) : (
            <div className="selected-file">
              <FaFileExcel className="file-icon" />
              <div className="file-info">
                <p className="file-name">{selectedFile.name}</p>
                <p className="file-size">
                  {(selectedFile.size / 1024).toFixed(2)} KB
                </p>
              </div>
              <button
                className="remove-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemoveFile();
                }}
                disabled={isUploading}
              >
                ✕
              </button>
            </div>
          )}
        </div>

        {selectedFile && !isUploading && (
          <button className="validate-btn" onClick={handleUpload}>
            Validate Emails
          </button>
        )}

        {isUploading && (
          <div className="progress-container">
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${uploadProgress}%` }}
              ></div>
            </div>
            <p className="progress-text">Uploading... {uploadProgress}%</p>
          </div>
        )}

        <div className="features">
          <div className="feature-item">
            <span className="feature-icon">⚡</span>
            <span>Batch Processing</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">✓</span>
            <span>Format & Domain Check</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">📊</span>
            <span>Detailed Reports</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FileUpload;
