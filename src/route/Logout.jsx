import React from "react";
import "./Logout.css";

export default function Logout({ user, onLogout }) {
  return (
    <div className="logout-panel">
      <div className="logout-panel__user">Logged in as: {user?.email}</div>
      <button className="logout-panel__btn" onClick={onLogout}>
        Logout
      </button>
    </div>
  );
}