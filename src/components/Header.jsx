import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 30px",
        backgroundColor: "#4CAF50",
        color: "white",
      }}
    >
      <h1>Smart Clinic</h1>
      <nav>
        <Link to="/" style={{ color: "white", marginRight: "15px", textDecoration: "none" }}>
          Home
        </Link>
        <Link to="/login" style={{ color: "white", marginRight: "15px", textDecoration: "none" }}>
          Login
        </Link>
        <Link to="/register" style={{ color: "white", textDecoration: "none" }}>
          Register
        </Link>
      </nav>
    </header>
  );
}

export default Header;
