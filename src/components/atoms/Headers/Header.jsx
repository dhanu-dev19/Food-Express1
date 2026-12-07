import React from 'react'

function Header({className = "deals-heading", headername="Up to -40% Food Express exclusive deals"}) {
  return (
    <h2 className={className}>{headername}</h2>
  )
}

export default Header