import React from 'react';
import './card.css';

function Card(props) {
  return (
    <div className="card">
      <img src={props.rasm} alt="" />
      <h2>{props.name}</h2>
      <p>{props.ish}</p>
      <p>{props.desc}</p>
    </div>
  );
}

export default Card;
