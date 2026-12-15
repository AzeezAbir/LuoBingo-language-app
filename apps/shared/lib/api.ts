import axios from 'axios';

// Create a configured axios instance
export const api = axios.create({
  // You can set a base URL here if needed:
  // baseURL: process.env.API_URL,
  timeout: 10000,
});
