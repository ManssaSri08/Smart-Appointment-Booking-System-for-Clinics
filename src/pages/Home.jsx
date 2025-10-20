import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Welcome to Smart Clinic</h1>
      <div style={{ marginTop: "30px" }}>
        <button
          style={{ margin: "10px", padding: "10px 20px" }}
          onClick={() => navigate("/login")}
        >
          Login
        </button>
        <button
          style={{ margin: "10px", padding: "10px 20px" }}
          onClick={() => navigate("/register")}
        >
          Register
        </button>
      </div>
    </div>
  );
}

export default Home;
