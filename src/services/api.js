import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const emailAPI = {
  // Upload and validate emails from Excel file
  uploadAndValidate: async (file, onProgress) => {
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await apiClient.post('/emails/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        onUploadProgress: (progressEvent) => {
          if (onProgress) {
            const percentCompleted = Math.round(
              (progressEvent.loaded * 100) / progressEvent.total
            );
            onProgress(percentCompleted);
          }
        },
      });
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to upload and validate file';
    }
  },

  // Download validated results
  downloadResults: (filename) => {
    return `${API_BASE_URL}/emails/download/${filename}`;
  },

  // Validate single email
  validateSingle: async (email) => {
    try {
      const response = await apiClient.post('/emails/validate', { email });
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to validate email';
    }
  },

  // Health check
  healthCheck: async () => {
    try {
      const response = await apiClient.get('/health');
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to connect to server';
    }
  },
};

export default emailAPI;
