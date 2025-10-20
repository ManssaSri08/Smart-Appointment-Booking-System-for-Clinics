import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Main from "./pages/Main";
import DoctorList from "./components/DoctorList";
import AppointmentForm from "./components/AppointmentForm";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/main" element={<Main />} />
        <Route path="/doctors/:category" element={<DoctorList />} />
        <Route path="/appointment/:category/:doctorName/:city" element={<AppointmentForm />} />
      </Routes>
    </Router>
  );
}

export default App;
