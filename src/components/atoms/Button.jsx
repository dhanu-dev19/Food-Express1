import React from 'react'

function Button({
  key,
  btnname,
  onClick,
  classname,
  type='submit',
  }) {
  return (
    <button key={key} type={type} onClick={onClick} className={classname}>{btnname}</button>
  )
}

export default Button;
