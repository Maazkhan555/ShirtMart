import React from "react";
import "./Carousel.css";

const Carousel = () => {
  return (
    <div
      id="shirtMartCarousel"
      className="carousel slide carousel-fade"
      data-bs-ride="carousel"
      data-bs-interval="4000"
    >
      <div className="carousel-inner">

        {/* Slide 1 */}
        <div className="carousel-item active">
          <div className="carousel-img">
            <img src="images/c1.jpg" alt="Premium Shirts" />
          </div>
          <div className="carousel-caption custom-caption">
            <h1 className="animate-text">Premium Shirts</h1>
            <p className="animate-text delay-1">
              Elevate your everyday style
            </p>
            <button className="btn btn-primary rounded-pill px-4 animate-text delay-2">
              Shop Now
            </button>
          </div>
        </div>

        {/* Slide 2 */}
        <div className="carousel-item">
          <div className="carousel-img">
            <img src="images/c2.jpg" alt="New Collection" />
          </div>
          <div className="carousel-caption custom-caption">
            <h1 className="animate-text">New Collection</h1>
            <p className="animate-text delay-1">
              Designed for modern men
            </p>
            <button className="btn btn-primary rounded-pill px-4 animate-text delay-2">
              Explore
            </button>
          </div>
        </div>

        {/* Slide 3 */}
        <div className="carousel-item">
          <div className="carousel-img">
            <img src="images/c3.jpg" alt="Best Quality" />
          </div>
          <div className="carousel-caption custom-caption">
            <h1 className="animate-text">Unmatched Quality</h1>
            <p className="animate-text delay-1">
              Comfort meets elegance
            </p>
            <button className="btn btn-primary rounded-pill px-4 animate-text delay-2">
              View Shirts
            </button>
          </div>
        </div>
      </div>

      {/* Controls */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#shirtMartCarousel"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon"></span>
      </button>

      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#shirtMartCarousel"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon"></span>
      </button>
    </div>
  );
};

export default Carousel;
