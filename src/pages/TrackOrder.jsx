import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import '../css/TrackOrder.css';
import DisplayOrder from '../components/molecules/TrackOrder/DisplayOrder';

const steps = ['Order Confirmed', 'Preparing Your Food', 'Out for Delivery', 'Delivered'];

function TrackOrder()
{
  const { state } = useLocation();
  console.log(state);
  const navigate = useNavigate();

  const [item, setItem] = useState(
  () => state?.orderItem || JSON.parse(localStorage.getItem('activeOrder'))
  );
  const [orders, setOrders] = useState(() => JSON.parse(localStorage.getItem('confirmedOrders')) || []);
  const [quantity, setQuantity] = useState(1);
  const [confirmed, setConfirmed] = useState(false);

  const price = item ? Number(String(item.price).replace('₹', '')) || 0 : 0;
  const itemTotal = price * quantity;
  const totalPaid = itemTotal + 30;


  const confirmOrder = () => {
    const newOrder = {
      id: `#FE${Date.now().toString().slice(-4)}`,
      title: item.title,
      image: item.image,
      quantity,
      totalPaid,
      date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const updated = [newOrder, ...orders];
    setOrders(updated);
    localStorage.setItem('confirmedOrders', JSON.stringify(updated));
    localStorage.removeItem('activeOrder');
    setItem(null);
    setConfirmed(true);
    navigate('/track-order', { replace: true, state: null })
  };

  if (!item && orders.length === 0) {
    return (
      <div className="track-page">
        <div className="track-empty-card">
          <h2>No Active Order Found</h2>
          <p>Select a dish from our menu to place and track your order.</p>
          <button className="track-primary-btn" onClick={() => navigate('/restaurants')}>
            Browse Menu
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="track-page">
      <div className="track-container">
        <div className="track-header">
          <div>
            <span className="track-badge">{confirmed ? 'ORDER CONFIRMED' : 'REVIEW ORDER'}</span>
            <h1 className="track-title">{item ? 'Your Current Order' : 'Your Orders'}</h1>
          </div>
          <button className="track-secondary-btn" onClick={() => navigate('/restaurants')}>
            + Order More Food
          </button>
        </div>


        {item && !confirmed &&(
          <div className="track-grid">
            <div className="track-card">
              <h2 className="track-card-heading">{confirmed ? 'Order Locked' : 'Order Summary'}</h2>

              <div className="ordered-item-box">
                <img src={item.image} alt={item.title} className="ordered-item-img" />
                <div className="ordered-item-info">
                  <span className="ordered-item-cat">{item.category}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>

                  <div className="ordered-item-bottom">
                    <span className="ordered-item-price">₹{itemTotal}</span>

                    {!confirmed ? (
                      <div className="qty-stepper">
                        <button onClick={() => quantity > 1 && setQuantity(quantity - 1)}>−</button>
                        <span>{quantity}</span>
                        <button onClick={() => setQuantity(quantity + 1)}>+</button>
                      </div>
                    ) : (
                      <span className="locked-qty">Quantity: {quantity} </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="bill-summary">
                <div className="bill-row"><span>Item Total ({quantity}x)</span><span>₹{itemTotal}</span></div>
                <div className="bill-row"><span>Delivery Fee</span><span>₹30</span></div>
                <div className="bill-row total"><span>Total Amount</span><span>₹{totalPaid}</span></div>
              </div>

              {!confirmed ? (
                <button className="confirm-order-btn" onClick={confirmOrder}>
                  Confirm Order • ₹{totalPaid}
                </button>
              ) : (
                <div className="confirmed-banner">✓ Order Confirmed! No further changes allowed.</div>
              )}
            </div>


          </div>
        )}

        <DisplayOrder orders={orders}/>
      </div>
    </div>
  );
}

export default TrackOrder;