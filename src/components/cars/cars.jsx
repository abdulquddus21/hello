import React from "react";
import "./cars.css";

function Cars({ image, title, description, buttonText }) {
  return (
    <div className="card">
      <img src={image} alt={title} />
      <div className="card-content">
        <h3>{title}</h3>
        <p>{description}</p>
        <button>{buttonText}</button>
      </div>
    </div>
  );
}

export default Cars;
