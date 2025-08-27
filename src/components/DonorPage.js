import React from "react";
import { useNavigate } from "react-router-dom";
import { mockDonations } from "../mockdata/donations"; // Example mock data import

function DonorPage() {
  const navigate = useNavigate();

  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const userName = isLoggedIn ? localStorage.getItem("userName") : "";

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login?role=donor", { replace: true });
  };

  if (!isLoggedIn) {
    return (
      <div style={{ textAlign: "center", padding: "30px" }}>
        <h1>Welcome!</h1>
        <p style={{ fontSize: "1.2em", fontStyle: "italic" }}>
          “No act of kindness, no matter how small, is ever wasted.”<br />
          — Aesop
        </p>
      </div>
    );
  }

  return (
    <div
      style={{
        padding: "40px",
        maxWidth: "500px",
        margin: "60px auto",
        boxShadow: "0 4px 20px rgba(0,0,0,0.10)",
        borderRadius: "18px",
        background: "rgba(255,255,255,0.96)",
      }}
    >
      <button
        onClick={handleLogout}
        style={{
          float: "right",
          padding: "8px 18px",
          background: "#e57373",
          color: "white",
          border: "none",
          borderRadius: "8px",
          fontWeight: "bold",
          marginBottom: "10px",
          cursor: "pointer",
        }}
      >
        Logout
      </button>
      <h1 style={{ marginBottom: "16px", color: "#2b475e" }}>
        Welcome, {userName}
      </h1>
      <h2 style={{ marginBottom: "8px" }}>Donor Dashboard</h2>
      <p style={{ marginBottom: "18px" }}>
        Thank you for sharing kindness! On this page you can:
      </p>
      <ul style={{ paddingLeft: "22px", color: "#444", fontSize: "1.15em" }}>
        <li>Add new food donations</li>
        <li>View your past donations</li>
        <li>Manage your donation schedule</li>
      </ul>

      {/* Example mock display */}
      <h3>Your Donations (mock data):</h3>
      <ul>
        {mockDonations.map((donation) => (
          <li key={donation.id}>
            {donation.food} - Quantity: {donation.quantity} (Donor:{" "}
            {donation.donor})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DonorPage;
