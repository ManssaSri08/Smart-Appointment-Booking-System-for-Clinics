const express = require("express");
const router = express.Router();
const sendTestEmail = require("./emailService");

// Simple in-memory storage for appointments
let appointments = [];

// POST /appointments - book an appointment
router.post("/", async (req, res) => {
  try {
    const { doctor, date, time, email, category, city, patientName } = req.body;

    if (!doctor || !date || !time || !email) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // Generate token number
    const token = Math.floor(Math.random() * 1000) + 1;

    const newAppointment = { doctor, date, time, email, category, city, token };
    appointments.push(newAppointment);

    // Send confirmation email (Ethereal)
    await sendTestEmail(email, newAppointment, patientName || "Patient");

    res.json(newAppointment);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// GET /appointments - get all appointments
router.get("/", (req, res) => {
  res.json(appointments);
});

// GET /appointments/:doctor - get appointments for a specific doctor
router.get("/:doctor", (req, res) => {
  const doctorAppointments = appointments.filter(a => a.doctor === req.params.doctor);
  res.json(doctorAppointments);
});

module.exports = router;
