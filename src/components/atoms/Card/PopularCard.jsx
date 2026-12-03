import React from 'react'
import RestaurantName from '../Headers/RestaurantName'

function PopularCard({popularRestaurants}) {
  return (
     <div className="popular-grid">
      {popularRestaurants.map(({id,logo,name,bgColor}) =>(
        <div key={id} className='restaurant-card'>
          <div
              className="restaurant-logo-box"
              style={{ backgroundColor: bgColor}}
            >
              <img
                src={logo}
                alt={name}
                className="restaurant-logo"
              />
            </div>
            <RestaurantName name={name} />
        </div>
      ))}
    </div>
  )
}

export default PopularCard
