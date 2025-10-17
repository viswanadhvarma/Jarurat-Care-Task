import React from "react";
import "./PatientModal.css";

const PatientModal = ({ patient, onClose }) => (
  <div className="modal-overlay">
    <div className="modal">
      <h2>{patient.name}</h2>
      <p><b>Age:</b> {patient.age}</p>
      <p><b>Gender:</b> {patient.gender}</p>
      <p><b>Contact:</b> {patient.contact}</p>
      <p><b>Address:</b> {patient.address}</p>
      <button onClick={onClose}>Close</button>
    </div>
  </div>
);

export default PatientModal;
