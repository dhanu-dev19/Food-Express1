import React, { useState } from 'react';


const faqData = [
  {
    id: 1,
    question: "How does Food Express work?",
    answer:
      "Food Express simplifies the food ordering process. Browse through our diverse menu, select your favorite dishes, and proceed to checkout. Your delicious meal will be on its way to your doorstep in no time!",
  },
  {
    id: 2,
    question: "What payment methods are accepted?",
    answer:
      "We accept all major UPI apps (Google Pay, PhonePe, Paytm), Debit/Credit cards, Net Banking, and Cash on Delivery (COD) so you can pay whichever way is easiest for you.",
  },
  {
    id: 3,
    question: "Can I track my order in real-time?",
    answer:
      "Yes! Visit the Track Order page anytime after placing an order to see live preparation updates, rider status, and estimated delivery time.",
  },
  {
    id: 4,
    question: "Is Food Express available in my area?",
    answer:
      "We deliver across major neighborhoods! Enter your 6-digit pincode in the search bar at the top of the Home page to check instant delivery coverage in your area.",
  },
];

function KnowMoreAboutUs() {


  const [active, setActiveId] = useState(1);

  const selectedFaq = faqData.find((item) => item.id === active);


  return (
    <section className="about-section">

      <div className="about-wrapper">
        <h2 className="about-heading">Know more about us!</h2>

        <div className="about-box">

          <div className="faq-list">
            {faqData.map((item) => (
              <div  key={item.id} className="faq-item">
                <button
                  type="button"
                  className={`faq-btn ${active === item.id ? 'active' : ''}`}
                  onClick={() => setActiveId(item.id)}
                >
                  {item.question}
                </button>

                {active === item.id && (
                  <p className="mobile-answer">{item.answer}</p>
                )}
              </div>
            ))}
          </div>

          <div className="about-right">
            <div className="steps-grid">
              <div className="step-card">
                <h4>Place an Order!</h4>
                <img
                  src="https://cdn-icons-png.flaticon.com/512/3081/3081559.png"
                  alt="Place an Order"
                />
                <p>Place order through our website or Mobile app</p>
              </div>

              <div className="step-card">
                <h4>Track Progress</h4>
                <img
                  src="https://cdn-icons-png.flaticon.com/512/2972/2972185.png"
                  alt="Track Progress"
                />
                <p>You can track your order status with delivery time</p>
              </div>

              <div className="step-card">
                <h4>Get your Order!</h4>
                <img
                  src="https://cdn-icons-png.flaticon.com/512/3500/3500833.png"
                  alt="Get your Order"
                />
                <p>Receive your order at a lightning fast speed!</p>
              </div>
            </div>

            {selectedFaq && (
              <p className="desktop-answer">{selectedFaq.answer}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default KnowMoreAboutUs;