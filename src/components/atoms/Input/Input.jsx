import React from 'react'

function Input(
  {
    id,
    type,
    name,
    placeholder,
    onChange,
    className,
    value,
    required,
  }
) {
  return (
    <input
       id={id}
       type={type}
       name={name}
       value={value}
       placeholder={placeholder}
       onChange={onChange}
       className={className}
       required={required}
       />
  )
}

export default Input
