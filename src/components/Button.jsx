import React from 'react'

const Button = ({ content, color, link }) => {
  return (
    <a href={link} target="_blank" rel="noopener noreferrer" className={`inline-block ${color} px-10 text-white rounded-md py-3`}>

      {content}
    </a>
  )
}

export default Button
