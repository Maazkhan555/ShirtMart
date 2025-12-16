import React from "react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <>

      {/* Hero Section */}
      <div
        className="d-flex align-items-center text-center text-light"
        style={{
          height: "55vh",
          background:
            "linear-gradient(rgba(0,0,0,.65), rgba(0,0,0,.65)), url('images/c3.jpg') center/cover",
          animation: "fadeIn 1.2s ease",
        }}
      >
        <div className="container">
          <h1 className="fw-bold display-4">About ShirtMart</h1>
          <p className="lead mt-3">
            Crafted with passion. Designed for confidence.
          </p>
        </div>
      </div>

      {/* Story Section */}
      <div className="container my-5">
        <div className="row align-items-center g-5">

          <div
            className="col-md-6"
            style={{
              animation: "slideLeft 1s ease",
            }}
          >
            <h2 className="fw-bold mb-3">Our Story</h2>
            <p className="text-muted">
              ShirtMart was founded with a simple mission — to deliver premium
              quality shirts that blend comfort, elegance, and modern style.
              Each piece is crafted using high-quality fabrics and timeless
              designs to suit every occasion.
            </p>
            <p className="text-muted">
              From casual wear to formal elegance, ShirtMart ensures every
              shirt reflects confidence and sophistication.
            </p>

            <Link
              to="/shop"
              className="btn btn-primary rounded-pill px-4 mt-3"
            >
              Explore Collection
            </Link>
          </div>

          <div
            className="col-md-6 text-center"
            style={{
              animation: "slideRight 1s ease",
            }}
          >
            <img
              src="images/ss2.jpg"
              alt="About ShirtMart"
              className="img-fluid rounded shadow"
            />
          </div>

        </div>
      </div>

      {/* Values Section */}
      <div
        className="py-5"
        style={{
          background: "#f8f9fa",
        }}
      >
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Why Choose ShirtMart</h2>
            <p className="text-muted">
              Premium quality. Trusted craftsmanship.
            </p>
          </div>

          <div className="row text-center g-4">
            <div className="col-md-4">
              <div className="p-4 bg-white shadow-sm h-100">
                <h5 className="fw-semibold">Premium Fabrics</h5>
                <p className="text-muted mt-2">
                  Only the finest materials for superior comfort and durability.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-4 bg-white shadow-sm h-100">
                <h5 className="fw-semibold">Modern Design</h5>
                <p className="text-muted mt-2">
                  Contemporary styles designed for today’s fashion.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-4 bg-white shadow-sm h-100">
                <h5 className="fw-semibold">Trusted Quality</h5>
                <p className="text-muted mt-2">
                  Quality assurance you can rely on.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Inline Animations */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }

          @keyframes slideLeft {
            from {
              opacity: 0;
              transform: translateX(-40px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }

          @keyframes slideRight {
            from {
              opacity: 0;
              transform: translateX(40px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
        `}
      </style>

    </>
  );
};

export default About;
