import axios from 'axios';

// Get API URL from environment or default to localhost
// CRITICAL: This must match your laptop's IP in .env
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://resq-app.infinityfreeapp.com';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 8000, // Increased timeout for slow networks
});

// Helper to handle API errors gracefully
export const handleApiError = (error: any) => {
  console.error("API Error Details:", error);
  if (error.code === "ERR_NETWORK") {
    console.warn("Network Error: Could not reach WampServer. Check IP and Firewall.");
  }
  return { success: false, message: 'backend_offline' };
};
