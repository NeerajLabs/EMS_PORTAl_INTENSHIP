import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addEmployee } from "../services/api";
import './addemp.css';

function AddEmployee() {
  const [form, setForm] = useState({
    id: "",
    name: "",
    email: "",
    phone: "",
    department: "",
    designation: "",
    salary: "",
    doj: ""
  });

  const navigate = useNavigate();


  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (!form.id || !form.name || !form.email) {
      return "ID, Name and Email are required";
    }

    if (!form.email.includes("@")) {
      return "Invalid Email";
    }

    if (form.salary && isNaN(form.salary)) {
      return "Salary must be numeric";
    }

    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      await addEmployee(form);
      alert("Employee Added ✅");

      // reset form
      setForm({
        id: "",
        name: "",
        email: "",
        phone: "",
        department: "",
        designation: "",
        salary: "",
        doj: ""
      });

      setError("");
    } catch (err) {
      setError("Error adding employee");
    }
     navigate("/records");
  };

  return (
    <div className="bg">
      <div className="card">
        <h2 className="title">Add Employee</h2>

        {error && <p className="error">{error}</p>}

        <form onSubmit={handleSubmit} className="form">

          <input name="id" value={form.id} placeholder="Employee ID" onChange={handleChange} />
          <input name="name" value={form.name} placeholder="Name" onChange={handleChange} />
          <input name="email" value={form.email} placeholder="Email" onChange={handleChange} />
          <input name="phone" value={form.phone} placeholder="Phone" onChange={handleChange} />
          <input name="department" value={form.department} placeholder="Department" onChange={handleChange} />
          <input name="designation" value={form.designation} placeholder="Designation" onChange={handleChange} />
          <input name="salary" value={form.salary} placeholder="Salary" onChange={handleChange} />
          <input type="date" name="doj" value={form.doj} onChange={handleChange} />

          <button type="submit">Add Employee</button>
        </form>
      </div>
    </div>
  );

}

export default AddEmployee;