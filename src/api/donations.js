// src/api/donations.js
import axios from "axios";

const API_BASE_URL = "https://your-backend-url/api";  // Replace with your real backend URL

export function getDonations() {
  return axios.get(`${API_BASE_URL}/donations`);
}
