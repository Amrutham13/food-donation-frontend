import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div
      style={{
        position: "relative",
        textAlign: "center",
        height: "80vh",
        color: "white",
        fontWeight: "bold",
      }}
    >
      {/* Background image */}
      <img
        src="https://static.independent.co.uk/s3fs-public/thumbnails/image/2020/03/18/17/istock-1127566187.jpg"
        alt="Food Donation"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          position: "absolute",
          top: 0,
          left: 0,
          opacity: 0.4,
          zIndex: -1,
        }}
      />

      {/* Content overlay */}
      <div
        style={{
          position: "relative",
          top: "50%",
          transform: "translateY(-50%)",
          padding: "20px",
          maxWidth: "600px",
          margin: "0 auto",
          backgroundColor: "rgba(0, 0, 0, 0.4)",
          borderRadius: "12px",
        }}
      >
        <h1>Welcome to the Food Donation App</h1>
        <p style={{
          fontSize: "1.2em",
          fontStyle: "italic",
          marginBottom: "40px",
          fontWeight: "normal",
          color: "white",
        }}>
          "No act of kindness, no matter how small, is ever wasted." — Aesop
        </p>

        <div style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
          <Link
            to="/auth-choice?role=donor"
            style={{
              padding: "15px 30px",
              backgroundColor: "#4CAF50",
              color: "white",
              borderRadius: "8px",
              textDecoration: "none",
              fontWeight: "bold",
              fontSize: "1.1em",
            }}
          >
            Donate Food
          </Link>

          <Link
            to="/auth-choice?role=recipient"
            style={{
              padding: "15px 30px",
              backgroundColor: "#2196F3",
              color: "white",
              borderRadius: "8px",
              textDecoration: "none",
              fontWeight: "bold",
              fontSize: "1.1em",
            }}
          >
            Request Food
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
