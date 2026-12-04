import React from 'react'

function GoogleMap({src="https://google.com", title="Google Map",height="450px"}) {
  return (
    <div >
      <iframe
  width="450"
  height="250"
  frameBorder="0"
  referrerPolicy="strict-origin-when-cross-origin"
  allowFullScreen />

    </div>
  )
}

export default GoogleMap