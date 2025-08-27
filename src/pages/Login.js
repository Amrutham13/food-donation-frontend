import React, { useState, useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { loginUser } from "../api/auth";
import { AuthContext } from "../context/AuthContext";

function Login() {
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  const role = params.get("role") || "donor";

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const { login } = useContext(AuthContext);

  const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
    setSuccessMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!passwordPattern.test(formData.password)) {
      setError("Password does not meet requirements.");
      return;
    }

    try {
      const response = await loginUser(formData.email, formData.password, role);

      // Assuming backend responds with token and user info
      login({
        token: response.token,
        user: { name: response.name || formData.email, role: response.role || role },
      });

      setSuccessMessage("Login successful!");
      setError("");

      if (role === "donor") {
        navigate("/donor");
      } else if (role === "recipient") {
        navigate("/recipient");
      } else {
        navigate("/dashboard");
      }
    } catch (error) {
      setError(error.message || "Login failed. Please check your credentials.");
      setSuccessMessage("");
    }
  };

  const pageStyle = {
    minHeight: "100vh",
    width: "100vw",
    backgroundImage:
      "url('https://bestforyou.org.uk/wp-content/uploads/2022/04/22.04.01-website-kindness.png')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  };

  const containerStyle = {
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    padding: "40px",
    maxWidth: "400px",
    width: "100%",
    borderRadius: "16px",
    boxShadow: "0 4px 30px rgba(0,0,0,0.25)",
  };

  const inputStyle = {
    padding: "12px",
    width: "100%",
    borderRadius: "12px",
    border: "1.5px solid #ccc",
    marginTop: "6px",
    marginBottom: "18px",
    fontSize: "1em",
  };

  const buttonStyle = {
    padding: "14px",
    width: "100%",
    borderRadius: "20px",
    backgroundColor: "#f9a825",
    border: "none",
    color: "#fff",
    fontWeight: "bold",
    fontSize: "1.1em",
    cursor: "pointer",
    boxShadow: "0 6px 12px rgba(249, 168, 37, 0.7)",
    transition: "background-color 0.3s ease",
  };

  return (
    <div style={pageStyle}>
      <div style={containerStyle}>
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
          Login as <span style={{ textTransform: "capitalize" }}>{role}</span>
        </h2>
        <form onSubmit={handleSubmit}>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            style={inputStyle}
          />
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            style={inputStyle}
          />
          {error && <div style={{ color: "red", marginBottom: "12px" }}>{error}</div>}
          {successMessage && <div style={{ color: "green", marginBottom: "12px" }}>{successMessage}</div>}
          <button
            type="submit"
            style={buttonStyle}
            onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#c17900")}
            onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#f9a825")}
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
