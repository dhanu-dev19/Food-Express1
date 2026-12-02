import React from 'react'

const popularRestaurants = [
  {
    id: 1,
    name: "McDonald's",
    bgColor: "#d91616",
    logo: "https://upload.wikimedia.org/wikipedia/commons/3/36/McDonald%27s_Golden_Arches.svg",
  },
  {
    id: 2,
    name: "Papa Johns",
    bgColor: "#005a2b",
    logo: "https://upload.wikimedia.org/wikipedia/commons/f/f0/Papa_John%27s_Logo_2019.svg",
  },
  {
    id: 3,
    name: "KFC",
    bgColor: "#e4002b",
    logo: "https://upload.wikimedia.org/wikipedia/en/b/bf/KFC_logo.svg",
  },
  {
    id: 4,
    name: "Texas Chicken",
    bgColor: "#ffffff",
    logo: "https://upload.wikimedia.org/wikipedia/en/6/64/Texas_Chicken_logo.svg",
  },
  {
    id: 5,
    name: "Burger King",
    bgColor: "#f5a623",
    logo: "https://upload.wikimedia.org/wikipedia/commons/8/85/Burger_King_logo_%281999%29.svg",
  },
  {
    id: 6,
    name: "Shaurma 1",
    bgColor: "#ffffff",
    logo: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=300&q=80",
  },
];


function PopularResturants() {
  return (
  <section className="popular-section">
    <h2 className="popular-heading">Popular Restaurants</h2>
    <div className="popular-grid">
      {popularRestaurants.map((restaurant) =>(
        <div key={restaurant.id} className='restaurant-card'>
          <div
              className="restaurant-logo-box"
              style={{ backgroundColor: restaurant.bgColor }}
            >
              <img
                src={restaurant.logo}
                alt={restaurant.name}
                className="restaurant-logo"
              />
            </div>
            <div className="restaurant-name-bar">
              {restaurant.name}
            </div>
        </div>
      ))}
    </div>
  </section>
  )
}

export default PopularResturants;
