import React, { useEffect, useState } from "react";
import CourseCard from "../Components/CourseCard";
import SearchBar from "../Components/SearchBar";
import { getInstructors } from "../services/api";

function Courses({
  courses,
  setCourses,
  enrolledCourses,
  setEnrolledCourses,
}) {
  const [searchText, setSearchText] = useState("");

  const [instructors, setInstructors] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  // Initial API Loading
  useEffect(() => {
    const loadInstructors = async () => {
      try {
        setLoading(true);

        const response = await getInstructors();

        setInstructors(response.data);

        setError("");
      } catch (error) {
        console.log(error);
        setError("Unable to load instructors.");
      } finally {
        setLoading(false);
      }
    };

    loadInstructors();
  }, []);

  // Logging course changes
  useEffect(() => {
    console.log("Course List Changed:", courses);
  }, [courses]);

  // Search
  const filteredCourses = courses.filter((course) =>
    course.title
      .toLowerCase()
      .includes(searchText.toLowerCase())
  );

  // Add course
  const addCourse = () => {
    const name = window.prompt(
      "Enter the course name:"
    );

    if (!name || name.trim() === "") {
      return;
    }

    const newCourse = {
      id: Date.now(),
      title: name,
      trainer: "New Trainer",
      duration: "30 Days",
    };

    setCourses((previousCourses) => [
      ...previousCourses,
      newCourse,
    ]);
  };

  // Delete course
  const deleteCourse = (id) => {
    setCourses((previousCourses) =>
      previousCourses.filter(
        (course) => course.id !== id
      )
    );

    setEnrolledCourses((previousCourses) =>
      previousCourses.filter(
        (course) => course.id !== id
      )
    );
  };

  // Enroll course
  const enrollCourse = (course) => {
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

    window.alert(
      `${course.title} enrolled successfully!`
    );
  };

  return (
    <div className="page">
      <div className="courses-top">
        <div>
          <p className="page-label">LEARNING</p>
          <h1>All Courses</h1>
        </div>

        <button
          className="primary-btn"
          onClick={addCourse}
        >
          + Add Course
        </button>
      </div>

      <SearchBar
        searchText={searchText}
        setSearchText={setSearchText}
      />

      <div className="course-grid">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onDelete={deleteCourse}
              onEnroll={enrollCourse}
            />
          ))
        ) : (
          <div className="no-results">
            <h2>No courses found</h2>
            <p>Try searching for another course.</p>
          </div>
        )}
      </div>

      <section className="instructors-section">
        <div className="section-heading">
          <p>OUR TEAM</p>
          <h2>Instructors</h2>
        </div>

        {loading && (
          <div className="loading-box">
            <div className="spinner"></div>
            <p>Loading instructors...</p>
          </div>
        )}

        {error && (
          <div className="error-box">
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && (
          <div className="instructor-grid">
            {instructors.map((instructor) => (
              <div
                className="instructor-card"
                key={instructor.id}
              >
                <div className="avatar">
                  {instructor.name
                    .charAt(0)
                    .toUpperCase()}
                </div>

                <h3>{instructor.name}</h3>

                <p>{instructor.email}</p>

                <small>
                  {instructor.company.name}
                </small>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Courses;