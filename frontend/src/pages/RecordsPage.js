import React from "react";
import { useNavigate } from "react-router-dom";
import ViewEmployees from "../components/ViewEmployees";


function RecordsPage() {
  const navigate = useNavigate();

  return (
    <div className="bg">

  <div className="logo-top">EMS</div>

  <div className="page-container">
<button className="back-btn" onClick={() => navigate("/")}>
  ← Back
</button>
    <div className="header">
      <h1>Employee Records</h1>

      <button onClick={() => navigate("/add")} className="add-btn">
        + Add Employee
      </button>
    </div>

    <ViewEmployees />

  </div>

</div>
  );
}
export default RecordsPage;