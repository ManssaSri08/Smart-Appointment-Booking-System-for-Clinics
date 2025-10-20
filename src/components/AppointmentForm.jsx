import React, { useState } from "react";
import { useParams } from "react-router-dom";

function AppointmentForm() {
  const { category, doctor, city } = useParams();

  const allSlots = [
    "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM",
    "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM",
    "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM",
    "04:00 PM", "04:30 PM"
  ];

  const [appointments, setAppointments] = useState([]);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [bookedToken, setBookedToken] = useState(null);

  const bookedSlots = appointments
    .filter(a => a.doctor === doctor && a.date === selectedDate)
    .map(a => a.time);

  const handleBooking = () => {
    if (!selectedDate || !selectedSlot) {
      alert("Please select both date and time slot.");
      return;
    }

    const token = appointments.length + 1;
    setAppointments([
      ...appointments,
      { doctor, category, city, date: selectedDate, time: selectedSlot, token }
    ]);
    setBookedToken(token);
    setSelectedSlot("");
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "40px",
        fontFamily: "Roboto, sans-serif",
        background: "linear-gradient(to right, #f0f7fa, #e6f2f5)",
        minHeight: "100vh",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          maxWidth: "600px",
          width: "100%",
          background: "#fff",
          padding: "30px",
          borderRadius: "15px",
          boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
          textAlign: "center",
        }}
      >
        <h2 style={{ color: "#1976d2", marginBottom: "10px" }}>
          Book Appointment with {doctor}
        </h2>
        <p style={{ fontSize: "1.1rem", color: "#444" }}>
          City: <strong>{city}</strong> | Specialty:{" "}
          <strong>{category.replace(/_/g, " ")}</strong>
        </p>

        {/* Date Selection */}
        <div style={{ margin: "20px 0" }}>
          <label style={{ fontSize: "1rem", marginRight: "10px" }}>
            Select Date:
          </label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => {
              setSelectedDate(e.target.value);
              setBookedToken(null);
              setSelectedSlot("");
            }}
            style={{
              padding: "10px",
              fontSize: "1rem",
              borderRadius: "5px",
              border: "1px solid #ccc",
            }}
          />
        </div>

        {/* Time Slot Selection */}
        {selectedDate && (
          <div style={{ marginTop: "20px" }}>
            <h4 style={{ marginBottom: "10px", color: "#333" }}>
              Available Time Slots
            </h4>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: "12px",
              }}
            >
              {allSlots.map((slot) => (
                <button
                  key={slot}
                  disabled={bookedSlots.includes(slot)}
                  style={{
                    padding: "10px 15px",
                    backgroundColor: bookedSlots.includes(slot)
                      ? "#ccc"
                      : selectedSlot === slot
                      ? "#1976d2"
                      : "#87ceeb",
                    color: bookedSlots.includes(slot) ? "#666" : "#fff",
                    border: "none",
                    borderRadius: "8px",
                    cursor: bookedSlots.includes(slot) ? "not-allowed" : "pointer",
                    fontSize: "1rem",
                    minWidth: "100px",
                    transition: "all 0.3s ease",
                  }}
                  onClick={() => setSelectedSlot(slot)}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Book Button */}
        {selectedSlot && (
          <div style={{ marginTop: "25px" }}>
            <p style={{ fontSize: "1.1rem" }}>
              Selected Slot: <strong>{selectedSlot}</strong>
            </p>
            <button
              onClick={handleBooking}
              style={{
                padding: "12px 30px",
                backgroundColor: "#28a745",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "1rem",
                fontWeight: "bold",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              }}
            >
              Confirm Appointment
            </button>
          </div>
        )}

        {/* Confirmation */}
        {bookedToken && (
          <div style={{ marginTop: "25px", color: "green" }}>
            <h3>✅ Appointment Confirmed!</h3>
            <p>Token Number: <strong>{bookedToken}</strong></p>
          </div>
        )}

        {/* Booked List */}
        <div style={{ marginTop: "30px", textAlign: "center" }}>
          <h4>Booked Appointments</h4>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {appointments
              .filter((a) => a.doctor === doctor)
              .map((a, idx) => (
                <li
                  key={idx}
                  style={{
                    margin: "6px 0",
                    padding: "8px 12px",
                    background: "#f9f9f9",
                    borderRadius: "6px",
                    fontSize: "0.95rem",
                  }}
                >
                  {a.date} - {a.time} | Token #{a.token}
                </li>
              ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default AppointmentForm;
