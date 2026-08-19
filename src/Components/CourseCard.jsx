import React from "react";
import { Link } from "react-router-dom";

function CourseCard({ course, onDelete, onEnroll }) {
  return (
    <div className="course-card">
      <div className="course-icon">📚</div>

      <h2>{course.title}</h2>

      <p>
        <strong>Trainer:</strong> {course.trainer}
      </p>

      <p>
        <strong>Duration:</strong> {course.duration}
      </p>

      <div className="course-buttons">
        <Link
          to={`/course/${course.id}`}
          className="details-btn"
        >
          View Details
        </Link>

        <button
          className="enroll-btn"
          onClick={() => onEnroll(course)}
        >
          Enroll
        </button>

        <button
          className="delete-btn"
          onClick={() => onDelete(course.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default CourseCard;