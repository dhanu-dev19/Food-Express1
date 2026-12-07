import React from 'react'
import '../../../css/RestaurantMap.css'
function RestaurantMap() {
  const name = "McDonald's";
  const branch = "South London";
  const address = "Tooley St, London Bridge, London SE1 2TF, United Kingdom";
  const phone = "+934443-43";
  return (
    <section className='res-map-section'>
      <div className="res-map-card">
        <iframe
        title={`${name} ${branch} Location`}
        className="res-map-iframe"
        src="https://www.openstreetmap.org/export/embed.html?bbox=-0.095%2C51.500%2C-0.075%2C51.509&layer=mapnik"
        loading="lazy"
        >
        </iframe>
        <div className="map-info-box">
        <h3 className="map-res-name">{name}</h3>
        <p className="map-res-branch">{branch}</p>
        <p className="map-res-address">{address}</p>

        <div className="map-contact-group">
            <strong>Phone number</strong>
            <a href={`tel:${phone}`} className="map-orange-link">
              {phone}
            </a>
          </div>
      </div>
      </div>




    </section>
  )
}

export default RestaurantMap
