import React, { useState, useEffect } from "react";
import "./App.css";

function App() {

  // List of images
  const images = [
    "https://picsum.photos/id/1015/800/400",
    "https://picsum.photos/id/1016/800/400",
    "https://picsum.photos/id/1018/800/400",
    "https://picsum.photos/id/1020/800/400"
  ];

  // State management
  const [currentIndex, setCurrentIndex] = useState(0);

  // Next Image
  const nextImage = () => {
    setCurrentIndex((prevIndex) =>
      (prevIndex + 1) % images.length
    );
  };

  // Previous Image
  const prevImage = () => {
    setCurrentIndex((prevIndex) =>
      (prevIndex - 1 + images.length) % images.length
    );
  };

  // Automatic Image Sliding
  useEffect(() => {
    const interval = setInterval(nextImage, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container">

      <h1>🎠 Image Carousel</h1>

      <div className="carousel">

        <button onClick={prevImage} className="prev">
          ❮
        </button>

        <img
          src={images[currentIndex]}
          alt="Carousel"
        />

        <button onClick={nextImage} className="next">
          ❯
        </button>

      </div>

      {/* Navigation Dots */}
      <div className="dots">
        {images.map((image, index) => (
          <span
            key={index}
            className={
              currentIndex === index ? "active" : ""
            }
            onClick={() => setCurrentIndex(index)}
          >
            ●
          </span>
        ))}
      </div>

      {/* Image Counter */}
      <p>
        Image {currentIndex + 1} of {images.length}
      </p>

    </div>
  );
}

export default App;
