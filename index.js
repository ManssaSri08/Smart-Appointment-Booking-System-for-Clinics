import express from "express";
import dotenv from "dotenv";

dotenv.config();
const app = express();

app.use(express.json());

// Simple route for testing
app.get("/", (req, res) => {
  res.send("Clinic System Backend is working ✅");
});

// Example API for doctors list
app.get("/api/doctors", (req, res) => {
  res.json([
    { id: 1, name: "Dr. Priya", specialty: "Cardiologist" },
    { id: 2, name: "Dr. Rahul", specialty: "Dermatologist" },
    { id: 3, name: "Dr. Meera", specialty: "Pediatrician" }
  ]);
});

// Example API for booking
app.post("/api/book", (req, res) => {
  const { name, doctor } = req.body;
  res.json({ message: `Appointment booked for ${name} with ${doctor}` });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
