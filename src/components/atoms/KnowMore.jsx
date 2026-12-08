import React from 'react'

function KnowMore({faqData=[], active,setActiveId }) {
  return (
    <div className="faq-list">
            {faqData.map(({id,question,answer }) => (
              <div  key={id} className="faq-item">
                <button
                  type="button"
                  className={`faq-btn ${active === id ? 'active' : ''}`}
                  onClick={() => setActiveId(id)}
                >
                  {question}
                </button>

                {active === id && (
                  <p className="mobile-answer">{answer}</p>
                )}
              </div>
            ))}
          </div>
  )
}

export default KnowMore