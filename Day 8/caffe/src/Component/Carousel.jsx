import React, { useState } from "react";
import Carousel from "react-bootstrap/Carousel";

const ControlledCarousel = () => {
  const [index, setIndex] = useState(0);

  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
  };

  return (
    <Carousel activeIndex={index} onSelect={handleSelect}>
      <Carousel.Item>
        <img
          className="d-block w-100"
          src="https://www.barista.co.in/sites/default/files/2026-02/Mailer%20Barita%20500%20cafe%20Website.webp"
          alt="First slide"
          style={{ height: "50vh", objectFit: "cover" }}
        />
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100"
          src="https://www.barista.co.in/sites/default/files/2024-04/cafe%20image-3.webp"
          alt="Second slide"
          style={{ height: "50vh", objectFit: "cover" }}
        />
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100"
          src="https://www.barista.co.in/sites/default/files/2024-04/cafe%20image-2.webp"
          alt="Third slide"
          style={{ height: "50vh", objectFit: "cover" }}
        />
      </Carousel.Item>
    </Carousel>
  );
};

export default ControlledCarousel;