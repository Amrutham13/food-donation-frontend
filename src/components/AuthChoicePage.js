import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

function AuthChoicePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  // Get the pre-selected role from query param
  const role = params.get("role") || "donor"; // default to donor if missing

  const handleAuthChoice = (choice) => {
    navigate(`/${choice}?role=${role}`); // 'choice' is either 'register' or 'login'
  };

  return (
    <div style={pageStyle}>
      <div style={containerStyle}>
        <h1 style={headingStyle}>Welcome to Food Rescue</h1>
        <p style={{ marginBottom: "24px" }}>
          Is this your first time here?
        </p>
        <button
          style={buttonStyle}
          onClick={() => handleAuthChoice("register")}
        >
          Yes, Register
        </button>
        <button
          style={{ ...buttonStyle, backgroundColor: "#43a047", marginTop: "20px" }}
          onClick={() => handleAuthChoice("login")}
        >
          No, Login
        </button>
      </div>
    </div>
  );
}

const pageStyle = {
  height: '100vh',
  width: '100vw',
  backgroundImage: "url('https://i.pinimg.com/1200x/da/d1/78/dad178adbd93a57cc79a19f1a02cfad5.jpg')",
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  padding: '20px',
};

const containerStyle = {
  backgroundColor: 'rgba(255, 255, 255, 0.9)',
  padding: '40px',
  borderRadius: '16px',
  boxShadow: '0 4px 30px rgba(0,0,0,0.25)',
  maxWidth: '400px',
  width: '100%',
  textAlign: 'center',
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
};

const headingStyle = {
  marginBottom: '30px',
  color: '#333',
  fontSize: '2em',
  fontWeight: 'bold',
};

const buttonStyle = {
  padding: '15px 30px',
  fontSize: '1.1em',
  color: '#fff',
  backgroundColor: '#faad28',
  border: 'none',
  borderRadius: '12px',
  cursor: 'pointer',
  fontWeight: 'bold',
  width: '100%',
  boxShadow: '0 6px 12px rgba(250, 173, 40, 0.7)',
  transition: 'background-color 0.3s ease'
};

export default AuthChoicePage;
