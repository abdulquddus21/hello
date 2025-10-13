import React from 'react'
import "./card.css"
function Card(props) {
  return (
    <div className="card">
      <div><img src={props.image} alt="" /></div>
      <div>
        <h3>{props.ism}</h3>
        <p>{props.work}</p>
      </div>
    </div>
  )
}

export default Card;
