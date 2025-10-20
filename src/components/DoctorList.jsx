import React from "react";
import { useParams, useNavigate } from "react-router-dom";

const doctorsData = {
  cardiologist: [
    { name: "Dr. Naveen Vennilavan", city: "Chennai", hospital: "Kauvery Hospital" },
    { name: "Dr. Pradeep K.S", city: "Chennai", hospital: "Apollo Hospital" },
    { name: "Dr. Ramesh Kumar", city: "Coimbatore", hospital: "Ganga Hospital" },
    { name: "Dr. Karthik Ram", city: "Madurai", hospital: "Madurai Medical Center" },
    { name: "Dr. S. Balaji", city: "Tiruchirappalli", hospital: "Sri Ram Hospital" },
    { name: "Dr. Vinoth Kumar", city: "Salem", hospital: "Salem Heart Care" },
    { name: "Dr. Arun K", city: "Vellore", hospital: "CMC Hospital" },
    { name: "Dr. Dinesh M", city: "Tirupur", hospital: "Kovai Medical Center" },
    { name: "Dr. Mohan S", city: "Dindigul", hospital: "Dindigul Heart Clinic" },
    { name: "Dr. S. Manohar", city: "Chennai", hospital: "Apollo Hospital" },
  ],

  dermatologist: [
    { name: "Dr. Meena R", city: "Chennai", hospital: "Vijaya Hospital" },
    { name: "Dr. Vinod Kumar", city: "Madurai", hospital: "Madurai Skin Center" },
    { name: "Dr. Karthik P", city: "Coimbatore", hospital: "Kovai Dermatology Clinic" },
    { name: "Dr. Anitha S", city: "Chennai", hospital: "Apollo Hospital" },
    { name: "Dr. Priya M", city: "Tiruchirappalli", hospital: "Sri Ram Hospital" },
    { name: "Dr. S. Nithya", city: "Salem", hospital: "Salem Skin Care" },
    { name: "Dr. Arun P", city: "Vellore", hospital: "CMC Hospital" },
    { name: "Dr. Ramesh V", city: "Coimbatore", hospital: "Ganga Hospital" },
    { name: "Dr. Nithya S", city: "Madurai", hospital: "Madurai Medical Center" },
    { name: "Dr. Ananya R", city: "Chennai", hospital: "Kauvery Hospital" },
  ],

  orthopedic: [
    { name: "Dr. Vignesh Pushparaj", city: "Chennai", hospital: "Chennai Spine Care" },
    { name: "Dr. Arun Kumar", city: "Madurai", hospital: "Apollo Hospital" },
    { name: "Dr. S. Balaji", city: "Coimbatore", hospital: "Ganga Hospital" },
    { name: "Dr. Karthik R", city: "Chennai", hospital: "Vijaya Hospital" },
    { name: "Dr. Pradeep S", city: "Tiruchirappalli", hospital: "Sri Ram Hospital" },
    { name: "Dr. R. Ajay", city: "Salem", hospital: "Salem Orthopedic Center" },
    { name: "Dr. Mohan K", city: "Vellore", hospital: "CMC Hospital" },
    { name: "Dr. Dinesh R", city: "Tirupur", hospital: "Kovai Medical Center" },
    { name: "Dr. S. Arul", city: "Madurai", hospital: "Madurai Medical Center" },
    { name: "Dr. Ramesh P", city: "Chennai", hospital: "Apollo Hospital" },
  ],

  obstetrician_gynecologist: [
    { name: "Dr. V. Sharmila", city: "Tirupur", hospital: "Sree Saran Medical Center" },
    { name: "Dr. Anitha R", city: "Chennai", hospital: "Apollo Hospital" },
    { name: "Dr. Priya S", city: "Madurai", hospital: "Madurai Medical Center" },
    { name: "Dr. R. Meena", city: "Coimbatore", hospital: "Kovai Hospital" },
    { name: "Dr. S. Kavya", city: "Chennai", hospital: "Kauvery Hospital" },
    { name: "Dr. Arunitha K", city: "Salem", hospital: "Salem Women’s Clinic" },
    { name: "Dr. Divya P", city: "Tiruchirappalli", hospital: "Sri Ram Hospital" },
    { name: "Dr. Nithya M", city: "Vellore", hospital: "CMC Hospital" },
    { name: "Dr. Priya Anand", city: "Chennai", hospital: "Apollo Hospital" },
    { name: "Dr. Sharmila R", city: "Madurai", hospital: "Madurai Medical Center" },
  ],

  pediatrician: [
    { name: "Dr. Aravind K", city: "Chennai", hospital: "Kauvery Hospital" },
    { name: "Dr. S. Nithya", city: "Coimbatore", hospital: "Ganga Hospital" },
    { name: "Dr. Ananya R", city: "Madurai", hospital: "Madurai Medical Center" },
    { name: "Dr. Priya M", city: "Tiruchirappalli", hospital: "Sri Ram Hospital" },
    { name: "Dr. R. Vinoth", city: "Salem", hospital: "Salem Children’s Clinic" },
    { name: "Dr. Dinesh M", city: "Chennai", hospital: "Apollo Hospital" },
    { name: "Dr. Karthik P", city: "Vellore", hospital: "CMC Hospital" },
    { name: "Dr. Meena R", city: "Coimbatore", hospital: "Kovai Medical Center" },
    { name: "Dr. Arun K", city: "Madurai", hospital: "Madurai Medical Center" },
    { name: "Dr. Vinoth Kumar", city: "Chennai", hospital: "Kauvery Hospital" },
  ],

  general_surgeon: [
    { name: "Dr. Prakash V", city: "Chennai", hospital: "Apollo Hospital" },
    { name: "Dr. R. Ajay", city: "Coimbatore", hospital: "Kovai Medical Center" },
    { name: "Dr. Karthik R", city: "Madurai", hospital: "Madurai Medical Center" },
    { name: "Dr. Mohan S", city: "Tiruchirappalli", hospital: "Sri Ram Hospital" },
    { name: "Dr. Vinoth Kumar", city: "Salem", hospital: "Salem Surgical Care" },
    { name: "Dr. Arul P", city: "Chennai", hospital: "Apollo Hospital" },
    { name: "Dr. Ramesh K", city: "Coimbatore", hospital: "Ganga Hospital" },
    { name: "Dr. S. Balaji", city: "Madurai", hospital: "Madurai Medical Center" },
    { name: "Dr. Karthik Anand", city: "Chennai", hospital: "Kauvery Hospital" },
    { name: "Dr. Arun Kumar", city: "Vellore", hospital: "CMC Hospital" },
  ],

  neurologist: [
    { name: "Dr. V. Rajesh", city: "Chennai", hospital: "Vijaya Hospital" },
    { name: "Dr. S. Karthik", city: "Coimbatore", hospital: "Ganga Hospital" },
    { name: "Dr. Arun P", city: "Madurai", hospital: "Apollo Hospital" },
    { name: "Dr. Pradeep S", city: "Chennai", hospital: "Kauvery Hospital" },
    { name: "Dr. Ramesh V", city: "Salem", hospital: "Salem Neuro Care" },
    { name: "Dr. Nithya S", city: "Tiruchirappalli", hospital: "Sri Ram Hospital" },
    { name: "Dr. Ananya R", city: "Vellore", hospital: "CMC Hospital" },
    { name: "Dr. Meena R", city: "Coimbatore", hospital: "Kovai Medical Center" },
    { name: "Dr. Vinoth Kumar", city: "Chennai", hospital: "Apollo Hospital" },
    { name: "Dr. Dinesh M", city: "Madurai", hospital: "Madurai Medical Center" },
  ],

  ent_specialist: [
    { name: "Dr. Meenakshi S", city: "Chennai", hospital: "Apollo Hospital" },
    { name: "Dr. R. Vinoth", city: "Madurai", hospital: "Madurai Medical Center" },
    { name: "Dr. P. Karthik", city: "Coimbatore", hospital: "Kovai Medical Center" },
    { name: "Dr. Arun K", city: "Chennai", hospital: "Vijaya Hospital" },
    { name: "Dr. Priya M", city: "Tiruchirappalli", hospital: "Sri Ram Hospital" },
    { name: "Dr. Nithya S", city: "Salem", hospital: "Salem ENT Care" },
    { name: "Dr. Vinoth Kumar", city: "Vellore", hospital: "CMC Hospital" },
    { name: "Dr. Meena R", city: "Coimbatore", hospital: "Kovai ENT Center" },
    { name: "Dr. Arun P", city: "Madurai", hospital: "Apollo Hospital" },
    { name: "Dr. S. Balaji", city: "Chennai", hospital: "Kauvery Hospital" },
  ],

  gastroenterologist: [
    { name: "Dr. Dinesh M", city: "Chennai", hospital: "Kauvery Hospital" },
    { name: "Dr. S. Vignesh", city: "Coimbatore", hospital: "Ganga Hospital" },
    { name: "Dr. Anil Kumar", city: "Madurai", hospital: "Apollo Hospital" },
    { name: "Dr. Vinoth Kumar", city: "Chennai", hospital: "Vijaya Hospital" },
    { name: "Dr. Ramesh P", city: "Tiruchirappalli", hospital: "Sri Ram Hospital" },
    { name: "Dr. Karthik R", city: "Salem", hospital: "Salem Gastro Care" },
    { name: "Dr. Arun P", city: "Vellore", hospital: "CMC Hospital" },
    { name: "Dr. Meena R", city: "Coimbatore", hospital: "Kovai Medical Center" },
    { name: "Dr. Priya S", city: "Madurai", hospital: "Madurai Medical Center" },
    { name: "Dr. Nithya S", city: "Chennai", hospital: "Apollo Hospital" },
  ],

  psychiatrist: [
    { name: "Dr. Nithya S", city: "Chennai", hospital: "Apollo Hospital" },
    { name: "Dr. Ramesh V", city: "Coimbatore", hospital: "Ganga Hospital" },
    { name: "Dr. Priya M", city: "Madurai", hospital: "Madurai Medical Center" },
    { name: "Dr. Arun K", city: "Chennai", hospital: "Kauvery Hospital" },
    { name: "Dr. Vinoth Kumar", city: "Salem", hospital: "Salem Mind Care" },
    { name: "Dr. Meena R", city: "Vellore", hospital: "CMC Hospital" },
    { name: "Dr. Ananya R", city: "Tiruchirappalli", hospital: "Sri Ram Hospital" },
    { name: "Dr. Dinesh M", city: "Coimbatore", hospital: "Kovai Medical Center" },
    { name: "Dr. S. Balaji", city: "Madurai", hospital: "Madurai Medical Center" },
    { name: "Dr. Karthik R", city: "Chennai", hospital: "Vijaya Hospital" },
  ],
};

function DoctorList() {
  const { category } = useParams();
  const navigate = useNavigate();
  const doctors = doctorsData[category] || [];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "40px",
        fontFamily: "Roboto, sans-serif",
        background: "linear-gradient(to right, #e6f2f5, #f0f7fa)",
        minHeight: "100vh",
        boxSizing: "border-box",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          fontSize: "2rem",
          color: "#1976d2",
          marginBottom: "20px",
        }}
      >
        Doctors for {category.replace(/_/g, " ")}
      </h2>

      {doctors.length === 0 ? (
        <p>No doctors found for this category.</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "20px",
            width: "100%",
            maxWidth: "1000px",
          }}
        >
          {doctors.map((doc, idx) => (
            <div
              key={idx}
              onClick={() =>
                navigate(`/appointment/${category}/${doc.name}/${doc.city}`)
              }
              style={{
                padding: "15px",
                border: "1px solid #ccc",
                borderRadius: "10px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                cursor: "pointer",
                backgroundColor: "#fff",
                textAlign: "center",
                fontSize: "1rem",
                transition: "transform 0.2s ease, background 0.3s ease",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "scale(1.05)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            >
              <strong>{doc.name}</strong>
              <br />
              {doc.hospital}, {doc.city}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default DoctorList;