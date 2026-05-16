import React from "react";
import { useNavigate } from "react-router-dom";
import "./Landing.css";

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="container">
      
      {/* LOGO */}
      <div className="logo">
        <div className="row">
          <span className="left">E</span>
          <span className="right">Employee</span>
        </div>

        <div className="row">
          <span className="left">M</span>
          <span className="right">Management</span>
        </div>

        <div className="row">
          <span className="left">S</span>
          <span className="right">System</span>
        </div>
      </div>

      {/* BUTTONS */}
      <div className="buttons">
        <button className="btn" onClick={() => navigate("/records")}>
          Records
        </button>

        <button className="btn" onClick={() => navigate("/help")}>
          Help
        </button>
      </div>

    </div>
  );
}

export default LandingPage;