import React from "react";
import "../App.scss";

function Contact() {
  const changeColor = () => {
    document.documentElement.style.setProperty("--primary-color", "red");
  };

  return (
    <div className="container">
      <h1>Contact Page</h1>
    </div>
  );
}

export default Contact;
