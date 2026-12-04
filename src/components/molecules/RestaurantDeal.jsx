import React,{useState} from 'react'
import CategoryTabs from '../atoms/CategoryTabs';
import Card from '../atoms/Card/Card';
import RestCard from '../atoms/Card/RestCard';


const menuCategories = [
  "Offers",
  "Burgers",
  "Fries",
  "Snacks",
  "Salads",
  "Cold drinks",
  "Desserts",
];

const offerCards = [
  {
    id: 1,
    restaurant: "McDonald's East London",
    name: "First Order Discount",
    discount: "-20%",
    price:"199",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    restaurant: "McDonald's East London",
    name: "Vegan Discount",
    discount: "-20%",
    price:"99",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    restaurant: "KFC London",
    name: "Free Ice Cream Offer",
    discount: "-100%",
    price:"0",
    image:
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80",
  },
];

const foodItems = [
  {
    id: 101,
    category: "Burgers",
    title: "Royal Cheese Burger with extra Fries",
    desc: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium",
    price: "₹230",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 102,
    category: "Burgers",
    title: "The classics for 3",
    desc:
      "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium sized French Fries, 3 cold drinks",
    price: "₹350",
    image:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 103,
    category: "Burgers",
    title: "Double Crispy Chicken Combo",
    desc:
      "2 Crispy Chicken Burgers, 2 medium French Fries, 2 chilled soft drinks",
    price: "₹290",
    image:
      "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 104,
    category: "Fries",
    title: "Peri Peri Masala Fries",
    desc: "Crispy golden fries tossed in spicy peri-peri seasoning",
    price: "₹120",
    image:
      "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 105,
    category: "Cold drinks",
    title: "Iced Caramel Cold Coffee",
    desc: "Chilled espresso blended with creamy milk and caramel drizzle",
    price: "₹140",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=400&q=80",
  },


  {
    id: 106,
    category: "Snacks",
    title: "Crispy Chicken Nuggets (6 Pcs)",
    desc: "Bite-sized golden chicken nuggets served with smoky BBQ and mustard dips",
    price: "₹160",
    image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 107,
    category: "Snacks",
    title: "Cheesy Pizza McPuff",
    desc: "Crispy baked pastry pocket stuffed with melted mozzarella, corn, and Italian herbs",
    price: "₹95",
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 108,
    category: "Snacks",
    title: "Spicy Paneer Wrap",
    desc: "Soft tortilla rolled with crispy herb-crusted paneer, lettuce, and tandoori mayo",
    price: "₹185",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=400&q=80",
  },

  {
    id: 109,
    category: "Salads",
    title: "Grilled Chicken Caesar Salad",
    desc: "Crisp romaine lettuce, tender grilled chicken strips, parmesan shavings, and croutons",
    price: "₹240",
    image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 110,
    category: "Salads",
    title: "Mediterranean Avocado Bowl",
    desc: "Fresh avocado, cherry tomatoes, cucumber, olives, and feta with lemon-herb dressing",
    price: "₹220",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80",
  },

  {
    id: 115,
    category: "Desserts",
    title: "Oreo McFlurry Swirl",
    desc: "Creamy vanilla soft serve blended with crunchy crushed Oreo cookie pieces",
    price: "₹135",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 116,
    category: "Desserts",
    title: "Hot Fudge Chocolate Brownie",
    desc: "Warm fudgy walnut brownie topped with vanilla ice cream and hot chocolate sauce",
    price: "₹165",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 117,
    category: "Desserts",
    title: "Strawberry Sundae Cup",
    desc: "Velvety vanilla soft serve swirled with sweet strawberry compote",
    price: "₹110",
    image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=400&q=80",
  },

];

function RestaurantDeal() {

  const [selectedCategory, setselectedCategory] = useState("Offers");

  const filteredFood = foodItems.filter(
    (item) => item.category === selectedCategory
  );


  return (
      <section className="menu-section">
        <div className="menu-tabs-bar">
          <div className="menu-tab-container">
            <CategoryTabs
              categories={menuCategories}
              selectedCategory={selectedCategory}
              onSelectCategory={setselectedCategory}
              variant='solid'
            />

          </div>
        </div>
        <div className="menu-container">
        {selectedCategory === "Offers" ? (

          <Card  filterdeal={offerCards}/>
        ) : (
          <>
            <h2 className="section-heading">{selectedCategory}</h2>
             <RestCard filteredFood={filteredFood}/>
          </>
        )}
      </div>
      </section>
  )
}

export default RestaurantDeal