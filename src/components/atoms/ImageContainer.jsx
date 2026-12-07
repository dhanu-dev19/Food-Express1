import React from 'react'

function ImageContainer({
  src,
  alt,
  className= "res-hero-image"
}) {
  return (
    <div className="res-hero-container">
    <img src={src} alt={alt} className={className} />
    </div>
  )
}

export default ImageContainer;