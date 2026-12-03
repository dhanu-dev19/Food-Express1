import React from 'react'


const statsData = [
  { id: 1, count: "546+", label: "Registered Riders" },
  { id: 2, count: "789,900+", label: "Orders Delivered" },
  { id: 3, count: "690+", label: "Restaurants Partnered" },
  { id: 4, count: "17,457+", label: "Food items" },
];



function StatsBanner() {
  return (
    <section className="stats-section">
      <div className="stats-banner">
        {statsData.map(({id, label, count}) =>(
        <div key={id} className="stat-item">
          <h3 className="stat-count">{count}</h3>
          <p className="stat-label">{label}</p>
        </div>
        ))}
      </div>
    </section>
  )
}

export default StatsBanner;
