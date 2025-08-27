import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../api/auth";

function RegistrationForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const isLengthValid = formData.password.length >= 8;
  const hasUppercase = /[A-Z]/.test(formData.password);
  const hasLowercase = /[a-z]/.test(formData.password);
  const hasNumber = /\d/.test(formData.password);
  const hasSpecialChar = /[@$!%*?&]/.test(formData.password);
  const passwordIsValid =
    isLengthValid && hasUppercase && hasLowercase && hasNumber && hasSpecialChar;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
    setSuccessMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, role, password, confirmPassword } = formData;

    if (!name.trim()) {
      setError("Name is required.");
      return;
    }
    if (!role) {
      setError("Please select a role.");
      return;
    }
    if (!passwordIsValid) {
      setError(
        "Password must be at least 8 characters long and include uppercase, lowercase, number, and special character."
      );
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      await registerUser({ name, email, role, password });
      setSuccessMessage("Registration successful! Redirecting to login...");
      setTimeout(() => {
        navigate("/login?role=" + role);
      }, 1500);
    } catch (err) {
      if (err.response && err.response.data) {
        setError(err.response.data.message || "Registration failed.");
      } else {
        setError("Network error. Please try again.");
      }
    }
  };

  // Keep background image and styles exactly as you had them before
  const pageStyle = {
    height: "100vh",
    width: "100vw",
    backgroundImage:
      "url('https://i.pinimg.com/1200x/da/d1/78/dad178adbd93a57cc79a19f1a02cfad5.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  };

  const containerStyle = {
    backgroundColor: "rgba(255, 255, 255, 0.85)",
    borderRadius: "16px",
    padding: "30px",
    maxWidth: "400px",
    width: "100%",
    boxShadow: "0 4px 15px rgba(0,0,0,0.25)",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  };

  const headingStyle = {
    textAlign: "center",
    marginBottom: "20px",
    fontWeight: "bold",
    fontSize: "1.8em",
    color: "#333",
  };

  const inputStyle = {
    width: "100%",
    padding: "10px 12px",
    marginBottom: "12px",
    borderRadius: "10px",
    border: "1.8px solid #c5a880",
    boxShadow: "inset 0 1px 3px rgba(197, 168, 128, 0.5)",
    fontSize: "1em",
  };

  const buttonStyle = {
    width: "100%",
    padding: "15px 0",
    backgroundColor: "#dba114",
    color: "white",
    fontWeight: "bold",
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
    fontSize: "1.1em",
    boxShadow: "0 4px 12px rgba(219,161,20,0.7)",
    transition: "background-color 0.3s ease",
  };

  const ruleStyle = (valid) => ({
    color: valid ? "green" : "red",
    fontWeight: valid ? "bold" : "normal",
    fontSize: "0.9em",
    marginBottom: "4px",
  });

  return (
    <div style={pageStyle}>
      <form onSubmit={handleSubmit} style={containerStyle}>
        <h2 style={headingStyle}>Register</h2>

        <label>Name:</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <label>Role:</label>
        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          required
          style={inputStyle}
        >
          <option value="" disabled>
            Select role
          </option>
          <option value="donor">Donor</option>
          <option value="recipient">Recipient</option>
        </select>

        <label>Password:</label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <div>
          <p style={ruleStyle(isLengthValid)}>• At least 8 characters</p>
          <p style={ruleStyle(hasUppercase)}>• At least one uppercase letter</p>
          <p style={ruleStyle(hasLowercase)}>• At least one lowercase letter</p>
          <p style={ruleStyle(hasNumber)}>• At least one number</p>
          <p style={ruleStyle(hasSpecialChar)}>• At least one special character (@$!%*?&)</p>
        </div>

        <label>Confirm Password:</label>
        <input
          type="password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        {error && (
          <p style={{ color: "red", fontWeight: "bold", textAlign: "center" }}>
            {error}
          </p>
        )}

        {successMessage && (
          <p style={{ color: "green", fontWeight: "bold", textAlign: "center" }}>
            {successMessage}
          </p>
        )}

        <button
          type="submit"
          style={buttonStyle}
          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#f3b119")}
          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#dba114")}
        >
          Register
        </button>
      </form>
    </div>
  );
}

export default RegistrationForm;
