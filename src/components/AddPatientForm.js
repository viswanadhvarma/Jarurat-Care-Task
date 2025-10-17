import React, { useState } from "react";
import "./AddPatientForm.css";

const AddPatientForm = ({ onAdd }) => {
  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    contact: "",
    address: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.age || !form.contact || !form.gender || !form.address) {
      alert("Please fill all fields!");
      return;
    }

    const newPatient = {
      id: Date.now(),
      ...form,
    };

    onAdd(newPatient);
    setForm({
      name: "",
      age: "",
      gender: "",
      contact: "",
      address: "",
    });
  };

  return (
    <div className="add-patient-form">
      <h3>Add New Patient</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          value={form.name}
          placeholder="Name"
          onChange={handleChange}
        />
        <input
          type="number"
          name="age"
          value={form.age}
          placeholder="Age"
          onChange={handleChange}
        />
        <select name="gender" value={form.gender} onChange={handleChange}>
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
        <input
          type="text"
          name="contact"
          value={form.contact}
          placeholder="Contact"
          onChange={handleChange}
        />
        <input
          type="text"
          name="address"
          value={form.address}
          placeholder="Address"
          onChange={handleChange}
        />

        <button type="submit">Add Patient</button>
      </form>
    </div>
  );
};

export default AddPatientForm;
