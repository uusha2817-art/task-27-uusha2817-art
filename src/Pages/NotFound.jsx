import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="page not-found-page">
      <div className="not-found-card">
        <div className="not-found-number">404</div>

        <h1>Page Not Found</h1>

        <p>
          The page you are looking for does not exist.
        </p>

        <Link
          to="/"
          className="primary-btn"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}

export default NotFound;