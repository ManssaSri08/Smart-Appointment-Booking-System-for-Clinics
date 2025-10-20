import React from "react";

function Footer() {
  return (
    <footer
      style={{
        textAlign: "center",
        padding: "15px",
        marginTop: "30px",
        backgroundColor: "#f2f2f2",
        borderTop: "1px solid #ccc",
      }}
    >
      <p>
        &copy; {new Date().getFullYear()} Smart Clinic. All rights reserved.
      </p>
      <p>
        Contact: <a href="mailto:info@smartclinic.com">info@smartclinic.com</a>
      </p>
    </footer>
  );
}

export default Footer;
