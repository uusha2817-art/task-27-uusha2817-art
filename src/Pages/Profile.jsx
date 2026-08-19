import React, { useContext } from "react";
import { UserContext } from "../context/UserContext";

function Profile({ enrolledCourses }) {
  const user = useContext(UserContext);

  return (
    <div className="page">
      <div className="profile-wrapper">
        <div className="profile-header">
          <div className="profile-avatar">
            {user.name.charAt(0)}
          </div>

          <div>
            <p className="page-label">STUDENT PROFILE</p>
            <h1>{user.name}</h1>
            <p>{user.email}</p>
          </div>
        </div>

        <div className="profile-section">
          <h2>Personal Information</h2>

          <div className="profile-info">
            <div>
              <span>Name</span>
              <strong>{user.name}</strong>
            </div>

            <div>
              <span>Email</span>
              <strong>{user.email}</strong>
            </div>
          </div>
        </div>

        <div className="profile-section">
          <h2>Enrolled Courses</h2>

          {enrolledCourses.length === 0 ? (
            <div className="empty-state">
              <h3>No enrolled courses</h3>
              <p>
                Enroll in a course to see it here.
              </p>
            </div>
          ) : (
            <div className="enrolled-list">
              {enrolledCourses.map((course) => (
                <div
                  className="enrolled-course"
                  key={course.id}
                >
                  <div>
                    <h3>{course.title}</h3>
                    <p>
                      Trainer: {course.trainer}
                    </p>
                  </div>

                  <span>
                    {course.duration}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;