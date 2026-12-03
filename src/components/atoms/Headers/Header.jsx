import React from 'react'

function Header({className = "deals-heading", headername}) {
  return (
    <h2 className={className}>{headername}</h2>
  )
}

export default Header