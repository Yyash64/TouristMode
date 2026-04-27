const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const analyzeUser = async (username) => {
  const response = await fetch(`${API_BASE_URL}/analyze/${username}`);
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to analyze user');
  }
  
  return response.json();
};

export const healthCheck = async () => {
  const response = await fetch(`${API_BASE_URL}/health`);
  return response.json();
};