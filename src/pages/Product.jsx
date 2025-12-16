import React from "react";
import { Link } from "react-router-dom";

const products = [
  { id: 1, img: "images/ss1.jpg", title: "Luxury Slim Fit Shirt", price: "3,499" },
  { id: 2, img: "images/ss2.jpg", title: "Premium Cotton Shirt", price: "3,199" },
  { id: 3, img: "images/ss3.jpg", title: "Designer Casual Shirt", price: "3,799" },
  { id: 4, img: "images/ss.jpg", title: "Formal Executive Shirt", price: "3,299" },
  { id: 5, img: "images/ss1.jpg", title: "Limited Edition Shirt", price: "4,199" },
  { id: 6, img: "images/ss2.jpg", title: "Modern Classic Shirt", price: "2,999" },
];

const Product = () => {
  return (
    <>

      {/* Hero Section */}
      <div
        className="d-flex align-items-center text-center text-light"
        style={{
          height: "60vh",
          background:
            "linear-gradient(rgba(0,0,0,.6), rgba(0,0,0,.6)), url('images/c2.jpg') center/cover",
          animation: "fadeIn 1.2s ease",
        }}
      >
        <div className="container">
          <h1 className="fw-bold display-4">New Arrivals</h1>
          <p className="lead mt-3">
            Discover our latest premium shirt collection
          </p>
          <Link
            to="/shop"
            className="btn btn-primary btn-lg rounded-pill px-5 mt-4"
          >
            Explore Collection
          </Link>
        </div>
      </div>

      {/* Products Section */}
      <div className="container my-5">
        <div className="row g-4">
          {products.map((product, index) => (
            <div
              className="col-lg-4 col-md-6"
              key={product.id}
              style={{
                animation: `slideUp 0.8s ease forwards`,
                animationDelay: `${index * 0.15}s`,
                opacity: 0,
              }}
            >
              <div className="card h-100 border-0 shadow-sm">

                {/* Image */}
                <div
                  className="d-flex align-items-center justify-content-center"
                  style={{ height: "260px", background: "#f8f9fa" }}
                >
                  <img
                    src={product.img}
                    alt={product.title}
                    className="img-fluid"
                    style={{
                      maxHeight: "100%",
                      transition: "transform 0.4s",
                    }}
                  />
                </div>

                {/* Body */}
                <div className="card-body text-center">
                  <h5 className="fw-semibold">{product.title}</h5>
                  <p className="fw-bold fs-5 mb-3">
                    Rs. {product.price}
                  </p>
                  <Link
                    to={`/product/${product.id}`}
                    className="btn btn-outline-primary rounded-pill px-4"
                  >
                    View Product
                  </Link>
                </div>

              </div>
            </div>
          ))}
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

          .card:hover img {
            transform: scale(1.08);
          }

          .card {
            transition: transform 0.3s, box-shadow 0.3s;
          }

          .card:hover {
            transform: translateY(-8px);
            box-shadow: 0 18px 40px rgba(0,0,0,.15);
          }
        `}
      </style>

    </>
  );
};

export default Product;
