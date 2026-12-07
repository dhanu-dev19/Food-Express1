import React,{useState} from 'react'
import RatingBadge from '../atoms/RatingBadge';
import '../../css/CustomerReviews.css'
import Button from '../atoms/Buttons/Button';
const defaultReviews = [
  {
    id: 1,
    name: "St Glx",
    location: "South London",
    date: "24th September, 2023",
    stars: "★★★★★",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    comment:
      "The positive aspect was undoubtedly the efficiency of the service. The queue moved quickly, the staff was friendly, and the food was up to the usual McDonald's standard – hot and satisfying.",
  },
  {
    id: 2,
    name: "Aarav Sharma",
    location: "East London",
    date: "12th October, 2023",
    stars: "★★★★★",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    comment:
      "Super fast delivery and everything arrived piping hot. The packaging kept the fries crispy and the burgers fresh. Definitely ordering again this weekend.",
  },
  {
    id: 3,
    name: "Priya Nair",
    location: "Central London",
    date: "5th November, 2023",
    stars: "★★★★★",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    comment:
      "Great value combos and smooth order tracking from kitchen to doorstep. The customer support team was also quick to help with a custom request.",
  },
  {
    id: 4,
    name: "Daniel Brooks",
    location: "West London",
    date: "19th November, 2023",
    stars: "★★★★☆",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    comment:
      "Consistent quality every single time. Even during late-night hours, the order was accurate and delivered right on schedule.",
  },
];


function CustomerReviews({
  title = "Customer Reviews",
  reviews = defaultReviews,
  overallRating = "3.4",
  overallStars = "★★★★☆",
  totalReviews = "1,360 reviews",
}) {

  const [startIndex, setStartIndex] = useState(0);


  function handlePrevious(){
    setStartIndex((prev) => (prev === 0)? reviews.length-1: prev -1);

  }

  function handleNext(){
    setStartIndex((prev) => (prev + 1) % reviews.length);
  }

  const visibleReviews = [0,1,2].map((offset) =>
    reviews[(startIndex + offset) % reviews.length]
   );
  return (
     <section className="reviews-section">
      <div className="reviews-container">
        <div className="reviews-header">
          <h2 className="reviews-title">
            {title}
          </h2>

          <div className="reviews-nav">

            <Button
              type={"button"}
              classname={"review-arrow-btn"}
              onClick={handlePrevious}
              aria-label={"Previous review"}
              btnname={"‹"}/>
            <Button
              type={"button"}
              classname={"review-arrow-btn"}
              onClick={handleNext}
              aria-label={"Next review"}
              btnname={"›"}
              />

          </div>
        </div>

        <div className="reviews-grid">
          {visibleReviews.map(
            ({ id, name, location, date, stars, avatar, comment }, idx) => (
              <article
                key={`${id}-${idx}`}
                className={`review-card review-slot-${idx}`}
              >
                <div className="review-card-top">

                  <div className="reviewer-profile">
                    <img
                      src={avatar}
                      alt={name}
                      className="reviewer-avatar"
                    />
                    <div className="reviewer-divider"></div>
                    <div className="reviewer-meta">
                      <h4 className="reviewer-name">{name}</h4>
                      <span className="reviewer-location">{location}</span>
                    </div>
                  </div>


                  <div className="review-rating-meta">
                    <span className="review-stars">{stars}</span>
                    <span className="review-date">{date}</span>
                  </div>
                </div>

                <p className="review-text">{comment}</p>
              </article>
            )
          )}
          </div>
      </div>

      <div className="reviews-bottom-badge">
      <RatingBadge
      rating={overallRating}
      stars={overallStars}
      reviewsCount={totalReviews}
      />
      </div>
     </section>
  );
}

export default CustomerReviews
