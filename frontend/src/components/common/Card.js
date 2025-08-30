import React from 'react';
import './card.css';

const Card = ({ title, value, onClick }) => {
  return (
    <div className="card" onClick={onClick}>
      <h3>{title}</h3>
      <p className="value">{value}</p>
    </div>
  );
};

export default Card;