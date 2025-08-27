import React from "react";

function FoodCard({ food }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      borderRadius: "8px",
      padding: "16px",
      margin: "16px",
      maxWidth: "300px",
      boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
    }}>
      <h3>{food.name}</h3>
      <p>Type: {food.type}</p>
      <p>Quantity: {food.quantity}</p>
      <p>Expiry: {food.expiry}</p>
    </div>
  );
}

export default FoodCard;
