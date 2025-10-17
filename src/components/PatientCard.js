import React from "react";
import "./PatientCard.css";

const PatientCard = ({ patient, onView }) => {
  return (
    <div className="patient-card">
      <h3>{patient.name}</h3>
      <p><b>Age:</b> {patient.age}</p>
      <p><b>Gender:</b> {patient.gender}</p>
      <p><b>Contact:</b> {patient.contact}</p>
      <p><b>Address:</b> {patient.address}</p>
      <button onClick={onView}>View Details</button>
    </div>
  );
};

export default PatientCard;
