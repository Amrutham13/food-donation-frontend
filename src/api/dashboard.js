import axios from "axios";

const API_BASE_URL = "http://localhost:8000/api";
 // replace with your backend URL

export function getDonationsData() {
  return axios.get(`${API_BASE_URL}/donations`); // Adjust endpoint as per your API
}

export function getStatsData() {
  return axios.get(`${API_BASE_URL}/stats`); // Adjust endpoint as per your API
}
