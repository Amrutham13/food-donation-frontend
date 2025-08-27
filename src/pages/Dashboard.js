import React, { useState, useEffect } from "react";
import {
  FaUserCircle,
  FaChartLine,
  FaChartPie,
  FaSearch,
  FaThLarge,
  FaBoxOpen,
  FaUsers,
  FaTruck,
  FaCog,
} from "react-icons/fa";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

import { mockDonations } from "../mockdata/donations"; // Your mock donations data

// Example mock for pie chart data and stats (add your own or import similarly)
const mockPieData = [
  { name: "Fruits", value: 40 },
  { name: "Veggies", value: 70 },
  { name: "Bread", value: 23 },
  { name: "Canned", value: 35 },
  { name: "Other", value: 18 },
];

const COLORS = ["#43a047", "#faad28", "#e57373", "#64b5f6", "#d4e157"];

function Dashboard() {
  const [donationsData, setDonationsData] = useState([]);
  const [pieData, setPieData] = useState([]);
  const [stats, setStats] = useState({
    totalDonations: 270,
    foodClaimedToday: 60,
    activeDonors: 15,
    activeRecipients: 25,
    deliveriesInProgress: 7,
  });
  const [userName] = useState("Test User");
  const [userRole] = useState("donor");
  const [searchText, setSearchText] = useState("");
  const [position, setPosition] = useState([40.7128, -74.006]);

  useEffect(() => {
    // Simulate fetching mock data
    setDonationsData(mockDonations);
    setPieData(mockPieData);
  }, []);

  const handleLogout = () => {
    // Implement your logout logic here (clearing tokens, redirecting, etc)
    alert("Logout clicked!");
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f8fafc" }}>
      {/* Sidebar */}
      <div
        style={{
          minWidth: 180,
          background: "#fff",
          boxShadow: "1px 0 8px rgba(0,0,0,0.04)",
          padding: "32px 12px 12px 12px",
        }}
      >
        <div style={{ marginBottom: 50 }}>
          <FaUserCircle
            size={52}
            color="#e57373"
            style={{ display: "block", margin: "0 auto" }}
          />
        </div>
        <div style={{ fontWeight: "bold", marginBottom: 18, fontSize: "1.06em" }}>
          Navigation
        </div>
        <nav>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            <li style={{ marginBottom: 16 }}>
              <FaThLarge style={{ marginRight: 12 }} /> Overview
            </li>
            <li style={{ marginBottom: 16 }}>
              <FaBoxOpen style={{ marginRight: 12 }} /> Donors / Food Listings
            </li>
            <li style={{ marginBottom: 16 }}>
              <FaUsers style={{ marginRight: 12 }} /> Recipients / Requests
            </li>
            <li style={{ marginBottom: 16 }}>
              <FaTruck style={{ marginRight: 12 }} /> Deliveries / Pickups
            </li>
            <li style={{ marginBottom: 16 }}>
              <FaCog style={{ marginRight: 12 }} /> Settings / Admin Tools
            </li>
          </ul>
        </nav>
      </div>

      {/* Main dashboard panel */}
      <div style={{ flex: 1, padding: "32px 5vw 32px 5vw" }}>
        {/* Top bar */}
        <div style={{ display: "flex", alignItems: "center", marginBottom: 24 }}>
          <FaUserCircle size={34} color="#e57373" style={{ marginRight: 16 }} />
          <span style={{ fontWeight: "bold", fontSize: "1.1em", marginRight: 16 }}>
            {userName ? `Welcome, ${userName}!` : ""}
          </span>
          <span
            style={{
              background: "#43a047",
              color: "#fff",
              padding: "6px 16px",
              borderRadius: "13px",
              fontSize: "0.98em",
            }}
          >
            {userRole === "donor" ? "Donor" : "Recipient"}
          </span>
          <div style={{ flex: 1 }} />
          <button
            onClick={handleLogout}
            style={{
              padding: "7px 18px",
              borderRadius: "12px",
              border: "none",
              background: "#f9a825",
              color: "#fff",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Logout
          </button>
        </div>

        {/* Search bar */}
        <div
          style={{
            background: "#fff",
            borderRadius: "14px",
            boxShadow: "0 2px 10px rgba(44,62,80,0.05)",
            padding: "16px",
            marginBottom: "25px",
            display: "flex",
            alignItems: "center",
          }}
        >
          <FaSearch size={20} color="#bdbdbd" style={{ marginRight: 8 }} />
          <input
            type="text"
            placeholder="Search donors, food, recipients, deliveries..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{
              border: "none",
              outline: "none",
              width: "100%",
              fontSize: "1.1em",
              background: "transparent",
            }}
          />
        </div>

        {/* Stats & charts */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 28, marginBottom: 30 }}>
          <StatBlock
            label="Total Food Donations"
            value={stats.totalDonations}
            icon={<FaBoxOpen size={28} color="#43a047" />}
          />
          <StatBlock
            label="Food Claimed Today"
            value={stats.foodClaimedToday}
            icon={<FaThLarge size={28} color="#faad28" />}
          />
          <StatBlock
            label="Active Donors"
            value={stats.activeDonors}
            icon={<FaUsers size={28} color="#e57373" />}
          />
          <StatBlock
            label="Active Recipients"
            value={stats.activeRecipients}
            icon={<FaUsers size={28} color="#64b5f6" />}
          />
          <StatBlock
            label="Deliveries in Progress"
            value={stats.deliveriesInProgress}
            icon={<FaTruck size={28} color="#43a047" />}
          />
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 38 }}>
          <div
            style={{
              background: "#fff",
              borderRadius: "18px",
              boxShadow: "0 2px 12px rgba(44,62,80,0.07)",
              padding: 24,
              flex: "2 2 320px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", marginBottom: 15 }}>
              <FaChartLine size={22} color="#43a047" style={{ marginRight: 7 }} />
              <span style={{ fontWeight: "600", fontSize: "1.04em" }}>Donations Over Time</span>
            </div>
            <LineChart width={370} height={230} data={donationsData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="food" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="quantity"
                stroke="#43a047"
                strokeWidth={3}
              />
            </LineChart>
          </div>

          <div
            style={{
              background: "#fff",
              borderRadius: "18px",
              boxShadow: "0 2px 12px rgba(44,62,80,0.07)",
              padding: 24,
              flex: "1 1 240px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", marginBottom: 15 }}>
              <FaChartPie size={22} color="#faad28" style={{ marginRight: 7 }} />
              <span style={{ fontWeight: "600", fontSize: "1.04em" }}>Food Categories Distribution</span>
            </div>
            <PieChart width={240} height={220}>
              <Pie
                data={pieData}
                cx={120}
                cy={100}
                labelLine={false}
                label={({ name }) => name}
                outerRadius={70}
                fill="#faad28"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Legend />
              <Tooltip />
            </PieChart>
          </div>
        </div>

        {/* Map Section */}
        <div
          style={{
            marginTop: 32,
            background: "#fff",
            padding: 20,
            borderRadius: 18,
            boxShadow: "0 2px 20px rgba(44,62,80,0.07)",
          }}
        >
          <h3 style={{ marginBottom: 16 }}>Donation Locations Map</h3>
          <MapContainer
            center={position}
            zoom={13}
            scrollWheelZoom={true}
            style={{ height: 400, width: "100%", borderRadius: 12 }}
          >
            <TileLayer
              attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker
              position={position}
              draggable={true}
              eventHandlers={{
                dragend: (e) => {
                  const newPos = e.target.getLatLng();
                  setPosition([newPos.lat, newPos.lng]);
                  console.log("Marker dragged to: ", newPos);
                },
              }}
            >
              <Popup>You can drag this marker!</Popup>
            </Marker>
          </MapContainer>
        </div>
      </div>
    </div>
  );
}

function StatBlock({ label, value, icon }) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 14,
        boxShadow: "0 2px 12px rgba(44,62,80,0.07)",
        minWidth: 170,
        padding: "20px 18px 18px 18px",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
      }}
    >
      {icon}
      <div
        style={{
          fontWeight: "bold",
          fontSize: "1.12em",
          marginTop: 4,
          marginBottom: 2,
        }}
      >
        {label}
      </div>
      <div style={{ fontSize: "2em", color: "#2b475e", fontWeight: "bold" }}>
        {value}
      </div>
    </div>
  );
}

export default Dashboard;
