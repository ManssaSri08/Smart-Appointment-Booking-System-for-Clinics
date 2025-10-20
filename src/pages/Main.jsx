import React from "react";
import { useNavigate } from "react-router-dom";

const specialists = [
  "Cardiologist",
  "Dermatologist",
  "Orthopedic Surgeon",
  "Obstetrician & Gynecologist",
  "Pediatrician",
  "General Surgeon",
  "Neurologist",
  "ENT Specialist",
  "Gastroenterologist",
  "Psychiatrist",
];

function Main() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "50px",
        fontFamily: "Arial, sans-serif",
        boxSizing: "border-box",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
        Welcome to Smart Clinic
      </h1>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        Select a Specialist:
      </h2>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "15px",
          maxWidth: "900px",
        }}
      >
        {specialists.map((spec, idx) => (
          <button
            key={idx}
            onClick={() =>
              navigate(
                `/doctors/${spec.toLowerCase().replace(/ & | /g, "_")}`
              )
            }
            style={{
              padding: "15px 25px",
              fontSize: "1rem",
              cursor: "pointer",
              borderRadius: "8px",
              border: "1px solid #ccc",
              backgroundColor: "#87ceeb",
              minWidth: "220px",
              textAlign: "center",
            }}
          >
            {spec}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Main;
