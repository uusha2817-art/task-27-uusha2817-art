import React from "react";
import {
  Link,
  useNavigate,
  useParams,
} from "react-router-dom";

function CourseDetails({
  courses,
  enrolledCourses,
  setEnrolledCourses,
}) {
  const { id } = useParams();

  const navigate = useNavigate();

  const course = courses.find(
    (item) => item.id.toString() === id
  );

  if (!course) {
    return (
      <div className="page">
        <div className="not-found-card">
          <h1>Course Not Found</h1>

          <Link to="/courses">
            Back to Courses
          </Link>
        </div>
      </div>
    );
  }

  const enrollCourse = () => {
    const alreadyEnrolled = enrolledCourses.some(
      (item) => item.id === course.id
    );

    if (alreadyEnrolled) {
      window.alert(
        "You are already enrolled in this course."
      );
      return;
    }

    setEnrolledCourses((previousCourses) => [
      ...previousCourses,
      course,
    ]);

    window.alert("Enrollment successful!");

    navigate("/profile");
  };

  return (
    <div className="page details-page">
      <div className="details-card">
        <div className="details-icon">🎓</div>

        <p className="page-label">COURSE DETAILS</p>

        <h1>{course.title}</h1>

        <div className="detail-item">
          <span>Trainer</span>
          <strong>{course.trainer}</strong>
        </div>

        <div className="detail-item">
          <span>Duration</span>
          <strong>{course.duration}</strong>
        </div>

        <button
          className="primary-btn full-btn"
          onClick={enrollCourse}
        >
          Enroll Course
        </button>

        <Link
          to="/courses"
          className="back-link"
        >
          ← Back to Courses
        </Link>
      </div>
    </div>
  );
}

export default CourseDetails;