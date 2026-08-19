import React, { useContext } from "react";
import { UserContext } from "../context/UserContext";

function Dashboard({ courses, enrolledCourses }) {
  const user = useContext(UserContext);

  return (
    <div className="page">
      <div className="page-title">
        <p>WELCOME BACK</p>
        <h1>{user.name}'s Dashboard</h1>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <div className="dashboard-icon">📚</div>
          <h3>Total Courses</h3>
          <strong>{courses.length}</strong>
        </div>

        <div className="dashboard-card">
          <div className="dashboard-icon">🎓</div>
          <h3>Enrolled Courses</h3>
          <strong>{enrolledCourses.length}</strong>
        </div>

        <div className="dashboard-card">
          <div className="dashboard-icon">👨‍🎓</div>
          <h3>Student</h3>
          <strong>{user.name}</strong>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;