import React from "react";

export const Card = ({ tittle, description, image }) => {
  return (
    <div className="card card-custom" style={{ width: "18rem" }}>
      <img src={image} className="card-img-top card-img-custom img-fluid " alt="..." />
      <div className="card-body">
        <h5 className="card-title">{tittle} </h5>
        <p className="card-text">{description} </p>
        <div className="card-btn-center">
          <button className="my-btn">Reservar este caballo</button>
        </div>
      </div>
    </div>
  );
};
