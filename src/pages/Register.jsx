import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleRegister = () => {
    if (!email || !name) {
      alert("Please enter both name and email.");
      return;
    }
    localStorage.setItem("user", JSON.stringify({ name, email }));
    navigate("/main");
  };

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "100vh",
      fontFamily: "Arial, sans-serif",
      padding: "20px",
      boxSizing: "border-box"
    }}>
      <h2 style={{ textAlign: "center" }}>Register to Smart Clinic</h2>
      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ padding: "10px", margin: "10px 0", width: "250px", fontSize: "1rem" }}
      />
      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ padding: "10px", margin: "10px 0", width: "250px", fontSize: "1rem" }}
      />
      <button
        onClick={handleRegister}
        style={{ padding: "10px 25px", fontSize: "1rem", marginTop: "10px", cursor: "pointer" }}
      >
        Register
      </button>
    </div>
  );
}

export default Register;
