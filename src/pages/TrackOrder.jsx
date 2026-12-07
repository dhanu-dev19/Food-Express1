import React from 'react'
import Footer from '../components/molecules/Footer';
import '../css/TrackOrder.css'
import Button from '../components/atoms/Buttons/Button';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';


const orderSteps = [
  { id: 1, title: 'Order Confirmed', time: 'Just now', status: 'done' },
  { id: 2, title: 'Preparing Your Food', time: 'In progress', status: 'active' },
  { id: 3, title: 'Out for Delivery', time: 'Est. 15 mins', status: 'pending' },
  { id: 4, title: 'Delivered', time: 'Est. 20–25 mins', status: 'pending' },
];


function TrackOrder() {
 const {state}  = useLocation();
const[quantity, setQuantity] = useState(1);


const orderItem = state?.orderItem || JSON.parse(localStorage.getItem('activeOrder'));

if(!orderItem){
  return(
    <div className="track-page">
        <div className="track-empty-card">
          <h2>No Active Order Found</h2>
          <p>Select a dish from our menu to place and track your order.</p>
          <button className="track-primary-btn" onClick={() => navigate('/restaurants')}>
            Browse Menu
          </button>
        </div>
      </div>
  )
}

const price = parseInt(String(orderItem.price).replace('₹','')) || 0;
const itemTotal = price * quantity;
const deliveryFee = 30;

const navigate = useNavigate()
return (
<>
<div className="track-page">
     <div className="track-empty-card">
      <h2>No Active Order Found</h2>
      <p>Select a dish from our menu to place and track your order.</p>
       <Button
       type='button'
       btnname={"Browser Menu"}
       classname={'track-primary-btn'}
       onClick={() => navigate('/restaurants')}
       />
     </div>
    </div>

    <Footer />
</>




  )
}

export default TrackOrder;