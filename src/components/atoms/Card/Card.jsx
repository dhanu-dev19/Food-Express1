import React from 'react'

function Card({filterdeal=[]}) {


  return (
    <div className="deals-grid">
      {filterdeal.map(({id,image,name,restaurant,discount,price})=>(
        <div key={id} className="deal-card">
          <img src={image} alt={name} className="deal-image" />
          <div className="deal-overlay"></div>
          <span className="discount-badge">{discount}</span>

          <div className="deal-info">
              <span className="deal-tag">{restaurant} • ₹{price}</span>
              <h3 className="deal-name">{name}</h3>
          </div>
        </div>
      ))}
     </div>
  )
}

export default Card
