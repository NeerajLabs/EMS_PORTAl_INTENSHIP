import React from "react";
import { useNavigate } from "react-router-dom";
import "./help.css";

function HelpPage() {
  const navigate = useNavigate();

  const serviceId = Math.floor(1000000000 + Math.random() * 9000000000);

  return (
    <div className="help-bg">
      <div className="help-card">

        <h1 className="help-title">Help & Support</h1>

        <p className="help-text">
          👋 Welcome to EMS (Employee Management System)
        </p>

        <div className="help-section">
          <h3>📌 How to Navigate</h3>
          <ul>
            <li>Go to <b>Records</b> to view all employees</li>
            <li>Use <b>Add Employee</b> to create new records</li>
            <li>Click <b>Edit</b> to update employee details</li>
            <li>Click <b>Delete</b> to remove an employee</li>
          </ul>
        </div>

        <div className="help-section">
          <h3>⚡ Tips</h3>
          <ul>
            <li>Use search bar to filter employees</li>
            <li>All changes are saved in real-time</li>
            <li>Always double-check ID before updating</li>
          </ul>
        </div>

        <button className="back-btn" onClick={() => navigate("/")}>
          ← Back to Home
        </button>

        <div className="help-footer">
          Service ID: <span>{serviceId}</span> <br />
          Status: <span>Unknown Support Channel</span>
        </div>

      </div>
    </div>
  );
}

export default HelpPage;