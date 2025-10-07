import React from 'react';
import './card2.css';

function Card2(props) {
  return (
    <div className="card">
      <img src={props.rasm} alt="" />
      <h2>{props.name}</h2>
      <p>{props.ish}</p>
      <p>{props.desc}</p>
    </div>
  );
}

export default Card2;
