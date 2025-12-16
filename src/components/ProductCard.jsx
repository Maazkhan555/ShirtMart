import React from "react";
import "./ProductCard.css";

const products = [
  {
    id: 1,
    img: "images/ss1.jpg",
    title: "Men Slim Fit Casual Shirt",
    price: "2,499",
    rating: 4.5,
  },
  {
    id: 2,
    img: "images/ss2.jpg",
    title: "Premium Cotton Formal Shirt",
    price: "3,199",
    rating: 4.7,
  },
  {
    id: 3,
    img: "images/ss3.jpg",
    title: "Stylish Checked Shirt",
    price: "2,899",
    rating: 4.3,
  },
];

const ProductCard = () => {
  return (
    <div className="container my-5">
      <h2 className="fw-bold mb-4 text-center">Featured Shirts</h2>

      <div className="row g-4">
        {products.map((product) => (
          <div className="col-md-4 col-sm-6" key={product.id}>
            <div className="product-card">
              
              <div className="product-img">
                <img src={product.img} alt={product.title} />
              </div>

              <div className="product-body">
                <h6 className="product-title">{product.title}</h6>
                <div className="rating">⭐ {product.rating}</div>
                <div className="price">Rs. {product.price}</div>

                <button className="btn add-cart-btn">
                  Add to Cart
                </button>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductCard;
