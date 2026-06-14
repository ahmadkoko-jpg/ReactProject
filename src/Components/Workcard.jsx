import React from "react";

function WorkCard({ image, title, description }) {
  return (
    <div className="card1">
      <img src={image} alt={title} style={{ width: "90%" }} />

      <h3>{title}</h3>

      <p style={{ textAlign: "left" }}>
        {description}
      </p>
    </div>
  );
}

export default WorkCard;