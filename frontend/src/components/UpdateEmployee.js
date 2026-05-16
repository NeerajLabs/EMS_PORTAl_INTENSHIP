import React, { useState } from "react";
import { updateEmployee, getEmployeeById } from "../services/api";
import "./updateemp.css";
import { useNavigate } from "react-router-dom";

function UpdateEmployee() {
  const navigate = useNavigate();
  const [id, setId] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    designation: "",
    salary: "",
    doj: ""
  });

  // LOAD DATA
  const handleLoad = async () => {
    try {
      const res = await getEmployeeById(id);
      setForm(res.data);
    } catch (err) {
      alert("Employee not found ❌");
    }
  };

  // UPDATE
  const handleUpdate = async () => {
    await updateEmployee(id, form);
    alert("Employee updated successfully ✅");
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="update-bg">
  
      <div className="update-card">
  <button className="back-btn" onClick={() => navigate("/records")}>
  ← Back
</button>
        <div className="update-header">
          <h2 className="update-title">Update Employee</h2>
          <p className="update-subtitle">
            Edit employee details and save changes
          </p>
        </div>

        <div className="update-divider" />

        <div className="field-group">

          {/* ID */}
          <div className="field-wrap id-field">
            <label className="field-label">Employee ID</label>
            <div className="field-input-wrap">
              <input
                className="update-input"
                value={id}
                onChange={(e) => setId(e.target.value)}
              />
            </div>
          </div>

          {/* LOAD */}
          <button className="update-btn load-btn" onClick={handleLoad}>
            Load Employee
          </button>

          {/* NAME */}
          <div className="field-wrap">
            <label className="field-label">Full Name</label>
            <div className="field-input-wrap">
              <input
                className="update-input"
                name="name"
                value={form.name}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* EMAIL */}
          <div className="field-wrap">
            <label className="field-label">Email Address</label>
            <div className="field-input-wrap">
              <input
                className="update-input"
                name="email"
                value={form.email}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* PHONE */}
          <div className="field-wrap">
            <label className="field-label">Phone</label>
            <div className="field-input-wrap">
              <input
                className="update-input"
                name="phone"
                value={form.phone}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* DEPARTMENT */}
          <div className="field-wrap">
            <label className="field-label">Department</label>
            <div className="field-input-wrap">
              <input
                className="update-input"
                name="department"
                value={form.department}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* DESIGNATION */}
          <div className="field-wrap">
            <label className="field-label">Designation</label>
            <div className="field-input-wrap">
              <input
                className="update-input"
                name="designation"
                value={form.designation}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* SALARY */}
          <div className="field-wrap">
            <label className="field-label">Salary</label>
            <div className="field-input-wrap">
              <input
                className="update-input"
                name="salary"
                value={form.salary}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* DOJ */}
          <div className="field-wrap">
            <label className="field-label">Date of Joining</label>
            <div className="field-input-wrap">
              <input
                type="date"
                className="update-input"
                name="doj"
                value={form.doj}
                onChange={handleChange}
              />
            </div>
          </div>

        </div>

        <button className="update-btn save-btn" onClick={handleUpdate}>
          Save Changes
        </button>

        <p className="update-footer">
          Changes will sync immediately to the <span>database</span>
        </p>

      </div>
    </div>
  );
}

export default UpdateEmployee;