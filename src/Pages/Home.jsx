import React from "react";
import { Link } from "react-router-dom";

function Home({ courses }) {
  const featuredCourses = courses.slice(0, 3);

  return (
    <div className="page">
      <section className="hero">
        <div>
          <p className="hero-small">ONLINE LEARNING PLATFORM</p>

          <h1>
            Learn Today.
            <br />
            Build Your Future.
          </h1>

          <p className="hero-text">
            Learn from professional trainers and build
            real-world skills through our courses.
          </p>

          <Link to="/courses" className="primary-btn">
            Explore Courses
          </Link>
        </div>
      </section>

      <section className="featured-section">
        <div className="section-heading">
          <p>POPULAR COURSES</p>
          <h2>Featured Courses</h2>
        </div>

        <div className="featured-grid">
          {featuredCourses.map((course) => (
            <div
              className="featured-card"
              key={course.id}
            >
              <div className="featured-icon">🎓</div>

              <h3>{course.title}</h3>

              <p>Trainer: {course.trainer}</p>

              <p>Duration: {course.duration}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;