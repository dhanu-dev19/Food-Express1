import React from 'react'

function DisplayOrder({orders}) {
  return(
    orders.length > 0 && (
          <section className="past-orders-section">
            <h2 className="past-orders-heading">Confirmed Orders ({orders.length})</h2>
            <div className="past-orders-grid">
              {orders.map(({id, title, image, quantity,totalPaid,date }) => (
                <div key={id} className="past-order-card">
                  <img src={image} alt={title} className="past-order-img" />
                  <div className="past-order-details">
                    <div className="past-order-top">
                      <span className="past-order-id">{id}</span>
                      <span className="past-order-status">✓ Confirmed</span>
                    </div>
                    <h3>{title}</h3>
                    <p>Qty: {quantity} • {date}</p>
                    <strong>Total Paid: ₹{totalPaid}</strong>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )
  )



}

export default DisplayOrder
