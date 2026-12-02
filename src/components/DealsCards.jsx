import React, { useState } from 'react'


 const dealsData = [
  {
    id: 1,
    name: "Chef Burgers Express",
    category: "Pizza & Fast food",
    price: 200,
    discount: "-40%",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    name: "Grand Ai Cafe",
    category: "Pizza & Fast food",
    price: 150,
    discount: "-20%",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    name: "Butterbrot Cafe",
    category: "Pizza & Fast food",
    price: 120,
    discount: "-17%",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 4,
    name: "Green Bowl Kitchen",
    category: "Vegan",
    price: 180,
    discount: "-30%",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 5,
    name: "Pure Plant Bistro",
    category: "Vegan",
    price: 150,
    discount: "-25%",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 6,
    name: "Fresh Leaf Cafe",
    category: "Vegan",
    price: 120,
    discount: "-15%",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 7,
    name: "Tokyo Roll House",
    category: "Sushi",
    price: 200,
    discount: "-35%",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 8,
    name: "Sakura Sushi Bar",
    category: "Sushi",
    price: 150,
    discount: "-20%",
    image: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 9,
    name: "Kyoto Bento Express",
    category: "Sushi",
    price: 120,
    discount: "-10%",
    image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 10,
    name: "Spice Route Grill",
    category: "Others",
    price: 150,
    discount: "-25%",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 11,
    name: "Sweet Cravings Bakery",
    category: "Others",
    price: 120,
    discount: "-30%",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 12,
    name: "Royal Biryani House",
    category: "Others",
    price: 150,
    discount: "-15%",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 13,
    name: "Chef Burgers Express",
    category: "Pizza & Fast food",
    price: 200,
    discount: "-40%",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 14,
    name: "Grand Ai Cafe",
    category: "Pizza & Fast food",
    price: 150,
    discount: "-20%",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 15,
    name: "Butterbrot Cafe",
    category: "Pizza & Fast food",
    price: 120,
    discount: "-17%",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 16,
    name: "Green Bowl Kitchen",
    category: "Vegan",
    price: 180,
    discount: "-30%",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 17,
    name: "Pure Plant Bistro",
    category: "Vegan",
    price: 150,
    discount: "-25%",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 18,
    name: "Fresh Leaf Cafe",
    category: "Vegan",
    price: 120,
    discount: "-15%",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 19,
    name: "Tokyo Roll House",
    category: "Sushi",
    price: 200,
    discount: "-35%",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 20,
    name: "Sakura Sushi Bar",
    category: "Sushi",
    price: 150,
    discount: "-20%",
    image: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 21,
    name: "Kyoto Bento Express",
    category: "Sushi",
    price: 120,
    discount: "-10%",
    image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 22,
    name: "Spice Route Grill",
    category: "Others",
    price: 150,
    discount: "-25%",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 23,
    name: "Sweet Cravings Bakery",
    category: "Others",
    price: 120,
    discount: "-30%",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 24,
    name: "Royal Biryani House",
    category: "Others",
    price: 150,
    discount: "-15%",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80",
  }
];

const categories = ["Vegan","Sushi", "Pizza & Fast food", "Others"];
function DealsCards() {
  const [selectedcategory, setSelectedCategory] = useState("Pizza & Fast food");

  const filterdeal = dealsData.filter(
    (item) => item.category === selectedcategory);


  return (
    <section className="deals-section">
     <div className="deals-header">
      <h2 className="deals-heading">
          Up to -40% Food Express exclusive deals
      </h2>
       <div className="category-tabs">
        {categories.map((category)=>(
          <button key={category}
            className={`tab-btn ${selectedcategory === category ? 'active':''}`}
            onClick={() => setSelectedCategory(category)}
            >
            {category}
          </button>
        ))}
       </div>
     </div>

     <div className="deals-grid">
      {filterdeal.map((deal)=>(
        <div key={deal.id} className="deal-card">
          <img src={deal.image} alt={deal.name} className="deal-image" />
          <div className="deal-overlay"></div>
          <span className="discount-badge">{deal.discount}</span>

          <div className="deal-info">
              <span className="deal-tag">Restaurant • ₹{deal.price}</span>
              <h3 className="deal-name">{deal.name}</h3>
          </div>
        </div>
      ))}
     </div>
    </section>
  );
}

export default DealsCards;
