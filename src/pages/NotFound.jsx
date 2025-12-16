import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div
      className="d-flex align-items-center justify-content-center text-center"
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #0b0f19, #121826)",
        color: "#fff",
        animation: "fadeIn 1s ease",
      }}
    >
      <div className="container">

        <h1 className="display-1 fw-bold">404</h1>
        <h3 className="fw-semibold mt-3">
          Page Not Found
        </h3>

        <p className="text-secondary mt-3">
          The page you’re looking for doesn’t exist or has been moved.
        </p>

        <Link
          to="/"
          className="btn btn-primary btn-lg rounded-pill px-5 mt-4"
        >
          Back to Home
        </Link>

      </div>

      {/* Inline animation */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
          }
        `}
      </style>
    </div>
  );
};

export default NotFound;
