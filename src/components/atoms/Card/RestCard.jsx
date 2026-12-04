import React from 'react'

function RestCard({filteredFood=[]}) {
  return (
    <div>
      <div className="food-grid">
              {filteredFood.map(({ id, title, desc, price, image }) => (
                <div key={id} className="food-card">
                  <div className="food-left">
                    <h3>{title}</h3>
                    <p>{desc}</p>
                    <span>{price}</span>
                  </div>

                  <div className="food-right">
                    <img src={image} alt={title} />
                    <button className="add-btn">+</button>
                  </div>
                </div>
              ))}
            </div>
    </div>
  )
}

export default RestCard
