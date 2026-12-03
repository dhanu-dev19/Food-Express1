import React from 'react'

function Button({btnname, classname}) {
  return (
    <button type='submit' className={classname}>{btnname}</button>
  )
}

export default Button