import React from "react";
import { Link } from "react-router-dom";

const products = [
  { id: 1, img: "images/ss1.jpg", title: "Casual Slim Fit Shirt", price: "2,499" },
  { id: 2, img: "images/ss2.jpg", title: "Premium Cotton Shirt", price: "3,199" },
  { id: 3, img: "images/ss3.jpg", title: "Formal Office Shirt", price: "2,899" },
  { id: 4, img: "images/ss.jpg", title: "Checked Stylish Shirt", price: "2,699" },
  { id: 5, img: "images/ss1.jpg", title: "Denim Casual Shirt", price: "3,499" },
  { id: 6, img: "images/ss2.jpg", title: "Classic White Shirt", price: "2,199" },
  { id: 7, img: "images/ss3.jpg", title: "Printed Summer Shirt", price: "2,599" },
  { id: 8, img: "images/ss.jpg", title: "Premium Black Shirt", price: "3,299" },
  { id: 9, img: "images/ss1.jpg", title: "Linen Casual Shirt", price: "3,899" },
  { id: 10, img: "images/ss2.jpg", title: "Slim Fit Blue Shirt", price: "2,799" },
  { id: 11, img: "images/ss3.jpg", title: "Designer Party Shirt", price: "4,199" },
  { id: 12, img: "images/ss.jpg", title: "Everyday Comfort Shirt", price: "2,399" },
];

const Shop = () => {
  return (
    <div className="container my-5">

      {/* Page Title */}
      <div className="text-center mb-5">
        <h1 className="fw-bold">Shop</h1>
        <p className="text-muted">
          Discover premium shirts crafted for comfort and style
        </p>
      </div>

      {/* Products */}
      <div className="row g-4">
        {products.map((product) => (
          <div className="col-lg-3 col-md-4 col-sm-6" key={product.id}>
            <div className="card h-100 shadow-sm border-0">

              {/* Image */}
              <div
                className="d-flex align-items-center justify-content-center"
                style={{ height: "240px", background: "#f8f9fa" }}
              >
                <img
                  src={product.img}
                  alt={product.title}
                  className="img-fluid"
                  style={{ maxHeight: "100%", objectFit: "contain" }}
                />
              </div>

              {/* Body */}
              <div className="card-body d-flex flex-column">
                <h6 className="fw-semibold">{product.title}</h6>
                <p className="fw-bold mb-3">Rs. {product.price}</p>

                <Link
                  to={`/product/${product.id}`}
                  className="btn btn-primary mt-auto"
                >
                  Explore
                </Link>
              </div>

            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default Shop;
