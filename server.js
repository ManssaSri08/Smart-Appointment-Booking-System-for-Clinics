const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const appointmentRoutes = require("./appointments"); // if appointments.js is in same folder

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Routes
app.use("/appointments", appointmentRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
