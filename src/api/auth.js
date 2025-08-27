import axios from "axios";
import { API_BASE_URL, API_KEY } from "../config";

// Toggle to switch between mock and real backend APIs
const USE_MOCK = true;

// Shared mock users array for multiple users
const mockUsers = [
  {
    email: "momo@gmail.com",
    password: "YourRegisteredPassword", // Replace with actual password used during registration
    role: "Donor",
  },
];

// Mocked registerUser function adds new user to mockUsers array
function mockRegisterUser(data) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const userExists = mockUsers.some(user => user.email === data.email);
      if (userExists) {
        reject({ success: false, message: "User already exists" });
      } else {
        mockUsers.push({
          email: data.email,
          password: data.password, // Store as plaintext only for mock/testing
          role: data.role,
        });
        resolve({ success: true, message: "User registered successfully" });
      }
    }, 500);
  });
}

// Mocked loginUser function validates against mockUsers array
function mockLoginUser(email, password, role) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = mockUsers.find(
        u => u.email === email && u.password === password && u.role === role
      );
      if (user) {
        resolve({ success: true, user: { email: user.email, role: user.role } });
      } else {
        reject({ success: false, message: "Invalid email or password" });
      }
    }, 500);
  });
}

// Real registerUser function calling backend API
function realRegisterUser(data) {
  return axios.post(`${API_BASE_URL}/api/register`, data, {
    headers: {
      Authorization: `Bearer ${API_KEY}`,
    },
  })
  .then(res => res.data)
  .catch(err => Promise.reject(err.response?.data || err));
}

// Real loginUser function calling backend API
function realLoginUser(email, password, role) {
  return axios.post(`${API_BASE_URL}/api/login`, { email, password, role }, {
    headers: {
      Authorization: `Bearer ${API_KEY}`,
    },
  })
  .then(res => res.data)
  .catch(err => Promise.reject(err.response?.data || err));
}

// Exported functions based on toggle
export const registerUser = USE_MOCK ? mockRegisterUser : realRegisterUser;
export const loginUser = USE_MOCK ? mockLoginUser : realLoginUser;
