import React from 'react'
import '../../css/RatingBadge.css'
function RatingBadge({
  rating = "3.4",
  stars = '★★★★☆',
  reviewsCount = "1,360 reviews",
  className=""
}) {
  return (
    <div className={`rating-badge-card ${className}`.trim()}>
      <span className="rating-badge-score">{rating}</span>
      <span className="rating-badge-stars">{stars}</span>
      <span className="rating-badge-count">{reviewsCount}</span>
    </div>
  )
}

export default RatingBadge