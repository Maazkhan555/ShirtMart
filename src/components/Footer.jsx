import React from "react";

const Footer = () => {
  return (
    <footer
      className="text-light pt-5"
      style={{ backgroundColor: "#0b0f19" }}
    >
      <div className="container">
        <div className="row g-4">

          {/* Brand */}
          <div className="col-md-4">
            <h3 className="fw-bold">
              Shirt<span style={{ color: "#0d6efd" }}>Mart</span>
            </h3>
            <p className="text-secondary mt-3">
              Premium quality shirts designed for modern style and everyday
              comfort.
            </p>
          </div>

          {/* Links */}
          <div className="col-md-2">
            <h6 className="fw-semibold mb-3">Shop</h6>
            <ul className="list-unstyled text-secondary">
              <li className="mb-2">Men</li>
              <li className="mb-2">Women</li>
              <li className="mb-2">New Arrivals</li>
              <li>Best Sellers</li>
            </ul>
          </div>

          <div className="col-md-2">
            <h6 className="fw-semibold mb-3">Company</h6>
            <ul className="list-unstyled text-secondary">
              <li className="mb-2">About Us</li>
              <li className="mb-2">Careers</li>
              <li className="mb-2">Blog</li>
              <li>Contact</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-md-4">
            <h6 className="fw-semibold mb-3">Subscribe</h6>
            <p className="text-secondary">
              Get updates on new arrivals and exclusive offers.
            </p>
            <div className="d-flex">
              <input
                type="email"
                className="form-control rounded-0"
                placeholder="Your email"
              />
              <button
                className="btn btn-primary rounded-0 px-4"
              >
                Join
              </button>
            </div>
          </div>

        </div>

        <hr className="border-secondary my-4" />

        {/* Bottom */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center pb-3">
          <p className="mb-2 mb-md-0 text-secondary">
            © {new Date().getFullYear()} ShirtMart. All rights reserved.
          </p>

          <div className="d-flex gap-3">
            <span className="text-secondary">Privacy</span>
            <span className="text-secondary">Terms</span>
            <span className="text-secondary">Support</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
