import React from 'react'
import '../../css/RestaurantInfoCard.css'

const deliveryTimings = [
  { day: 'Monday', time: '12:00 AM-3:00 AM, 8:00 AM-3:00 AM' },
  { day: 'Tuesday', time: '8:00 AM-3:00 AM' },
  { day: 'Wednesday', time: '8:00 AM-3:00 AM' },
  { day: 'Thursday', time: '8:00 AM-3:00 AM' },
  { day: 'Friday', time: '8:00 AM-3:00 AM' },
  { day: 'Saturday', time: '8:00 AM-3:00 AM' },
  { day: 'Sunday', time: '8:00 AM-12:00 AM' },
];

const operationalTimings = [
  { day: 'Monday', time: '8:00 AM-3:00 AM' },
  { day: 'Tuesday', time: '8:00 AM-3:00 AM' },
  { day: 'Wednesday', time: '8:00 AM-3:00 AM' },
  { day: 'Thursday', time: '8:00 AM-3:00 AM' },
  { day: 'Friday', time: '8:00 AM-3:00 AM' },
  { day: 'Saturday', time: '8:00 AM-3:00 AM' },
  { day: 'Sunday', time: '8:00 AM-3:00 AM' },
];


function RestaurantInfoCard() {
  return (
    <section className="res-info-section">
      <div className="res-info-card">
        <div className="info-col">
          <h3 className="info-heading">
            <span className="info-icon">
        <svg xmlns="http://w3.org" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
       <path d="M10 17h4V5H2v12h3" />
       <path d="M20 17h2v-3.34a4 4 0 0 0-1.17-2.83L19 9h-5" />
       <path d="M14 17h1" />
       <circle cx="7.5" cy="17.5" r="2.5" />
       <circle cx="17.5" cy="17.5" r="2.5" />
      </svg>
              </span>Delivery information
          </h3>

          <ul className="info-list">
            {deliveryTimings.map(({day,time}) =>(
              <li key={day}>
                <strong>{day}:</strong>{time}
              </li>
            ))}
            <li>
              <strong>Estimated time until delivery:</strong> 20 min
            </li>

          </ul>
        </div>

        <div className="info-col">
          <h3 className="info-heading">
            <span className="info-icon">
              <svg xmlns="http://w3.org" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
  <circle cx="12" cy="8" r="4" />
  <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
</svg>
              </span> Contact information
          </h3>

          <p className="contact-note">
            If you have allergies or other dietary restrictions, please contact
            the restaurant. The restaurant will provide food-specific
            information upon request.
          </p>

          <div className="contact-detail">
            <strong>Phone number</strong>
            <a href="tel:+93444343" className="contact-link">
              +934443-43
            </a>
          </div>

          <div className="contact-detail">
            <strong>Website</strong>
            <a
              href="http://mcdonalds.uk/"
              target="_blank"
              rel="noreferrer"
              className="contact-link"
            >
              http://mcdonalds.uk/
            </a>
          </div>
        </div>

        <div className="info-col dark-panel">
          <h3 className="info-heading light-text">
            <span className="info-icon">
              <svg xmlns="http://w3.org" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
               </svg>

              </span> Operational Times
          </h3>

          <ul className="info-list light-list">
            {operationalTimings.map(({ day, time }) => (
              <li key={day}>
                <strong>{day}:</strong> {time}
              </li>
            ))}
          </ul>
        </div>


      </div>


    </section>
  )
}

export default RestaurantInfoCard