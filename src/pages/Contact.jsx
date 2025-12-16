import React from "react";

const Contact = () => {
  return (
    <>

      {/* Hero Section */}
      <div
        className="d-flex align-items-center text-center text-light"
        style={{
          height: "50vh",
          background:
            "linear-gradient(rgba(0,0,0,.65), rgba(0,0,0,.65)), url('images/c3.jpg') center/cover",
          animation: "fadeIn 1s ease",
        }}
      >
        <div className="container">
          <h1 className="fw-bold display-4">Contact Us</h1>
          <p className="lead mt-3">
            We’d love to hear from you! Send us a message and we’ll get back promptly.
          </p>
        </div>
      </div>

      {/* Contact Form Section */}
      <div className="container my-5">
        <div
          className="row justify-content-center"
          style={{ animation: "slideUp 1s ease" }}
        >
          <div className="col-lg-6">
            <div className="card shadow-sm border-0 p-4">
              <h3 className="fw-bold mb-4 text-center">Get in Touch</h3>

              <form>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Name</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Your Name"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Your Email"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Message</label>
                  <textarea
                    className="form-control"
                    rows="5"
                    placeholder="Your Message"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100 rounded-pill fw-semibold"
                >
                  Send Message
                </button>
              </form>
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

          @keyframes slideUp {
            from {
              opacity: 0;
              transform: translateY(40px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>

    </>
  );
};

export default Contact;
