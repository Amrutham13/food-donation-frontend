import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// Import pages and components
import Home from "./components/Home";
import RegistrationForm from "./components/RegistrationForm";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import DonorPage from "./components/DonorPage";
import RecipientPage from "./components/RecipientPage";
import ProtectedRoute from "./components/ProtectedRoute";
import AuthChoicePage from "./components/AuthChoicePage"; // New auth choice component

function App() {
  return (
    <Router>
      {/* Navigation */}
      <nav style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>
        <Link to="/" style={{ marginRight: "10px" }}>
          Home
        </Link>
        <Link to="/register" style={{ marginRight: "10px" }}>
          Register
        </Link>
        <Link to="/login" style={{ marginRight: "10px" }}>
          Login
        </Link>
        <Link to="/dashboard" style={{ marginRight: "10px" }}>
          Dashboard
        </Link>
        <Link to="/donor" style={{ marginRight: "10px" }}>
          Donor Dashboard
        </Link>
        <Link to="/recipient" style={{ marginRight: "10px" }}>
          Recipient Dashboard
        </Link>
        <Link to="/auth-choice?role=donor">Donate Food</Link>

      </nav>

      {/* Routes */}
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/auth-choice" element={<AuthChoicePage />} />
        <Route path="/register" element={<RegistrationForm />} />
        <Route path="/login" element={<Login />} />

        {/* Protected routes with role-based access */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowedRoles={["donor", "recipient"]}>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/donor"
          element={
            <ProtectedRoute allowedRoles={["donor"]}>
              <DonorPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/recipient"
          element={
            <ProtectedRoute allowedRoles={["recipient"]}>
              <RecipientPage />
            </ProtectedRoute>
          }
        />

        {/* Fallback route to home */}
        <Route path="*" element={<Home />} />
      </Routes>
    </Router>
  );
}

export default App;
