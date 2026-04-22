import React from 'react'
import '../index.css'

const Card = ({ image, name, description, tag = "Character" }) => {
  return (
    <div className="card">
      <div className="card-image-wrapper">
        <img src={image} alt={name} className="card-image" />
      </div>
      <div className="card-body">
        <h3 className="card-title">{name}</h3>
        <p>{description}</p>
        <div className="card-footer">
          <span className="card-tag">{tag}</span>
          <div className="card-arrow">
            <svg viewBox="0 0 24 24" className="arrow-icon">
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card