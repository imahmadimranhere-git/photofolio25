import React, { useContext } from 'react'
import { FaLink } from 'react-icons/fa'
import { ImEnlarge2 } from 'react-icons/im'
import { AppContext, useGlobal } from '../context/AppContext'
const SingleImage = ({ image , id }) => {

const {  setImageID , setShow } = useGlobal()

const handleClick = ()=>{
  setImageID(id)
  setShow (true)
}

  return (
    <>
      <div className='relative group'>
  
  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-center items-center gap-3 text-xl">
  <div className="transform translate-y-3 flex gap-2 group-hover:translate-y-0 transition-transform duration-300">
    <ImEnlarge2 onClick={handleClick}/>
    <FaLink />
    </div>
   </div>
   <img src={image} alt="nature" className="w-full h-75 rounded-2xl object-cover" />
   </div>

    </>
  )
}

export default SingleImage
