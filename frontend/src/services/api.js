import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

export const predictReview = async (text) => {
  const response = await axios.post(`${API_URL}/predict`, { text });
  return response.data;
};

export const analyzeCSV = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  const response = await axios.post(`${API_URL}/analyze/csv`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const analyzeURL = async (url) => {
  const response = await axios.post(`${API_URL}/analyze/url`, { url });
  return response.data;
};

export const getDashboardStats = async () => {
  const response = await axios.get(`${API_URL}/dashboard/stats`);
  return response.data;
};
