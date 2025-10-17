import React, { useState, useEffect } from "react";
import PatientCard from "../components/PatientCard";
import PatientModal from "../components/PatientModal";
import AddPatientForm from "../components/AddPatientForm";
import patientsData from "../data/patients.json";
import "./Patients.css";

const Patients = () => {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setPatients(patientsData);
      setLoading(false);
    }, 1000);
  }, []);

  const filtered = patients.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const addPatient = (newPatient) => setPatients([...patients, newPatient]);

  if (loading) return <p className="loading">Loading patient data...</p>;

  return (
    <div className="patients-page">
      <h2>Patient Records</h2>
      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-bar"
      />

      {/* Add Patient Form */}
      <AddPatientForm onAdd={addPatient} />

      <div className="patient-grid">
        {filtered.map((p) => (
          <PatientCard key={p.id} patient={p} onView={() => setSelectedPatient(p)} />
        ))}
      </div>

      {selectedPatient && (
        <PatientModal patient={selectedPatient} onClose={() => setSelectedPatient(null)} />
      )}
    </div>
  );
};

export default Patients;
