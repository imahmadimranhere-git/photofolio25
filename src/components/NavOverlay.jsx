import React, { useEffect } from 'react'
import { navbarData } from '../data/navbar-list'
import { Link } from 'react-router-dom'

const NavOverlay = ({ setShowOverlay }) => {

  // Scroll Lock
  useEffect(() => {
    document.body.style.overflow = "hidden"

    return () => {
      document.body.style.overflow = "auto"
    }
  }, [])

  return (
    <div className="fixed inset-0 bg-black bg-opacity-95 flex justify-center items-center z-50">

      <div className='w-[90%] h-[90%] bg-[#1A1A1A] p-8 flex flex-col'>

        <button
          className="self-end text-white text-lg"
          onClick={() => setShowOverlay(false)}
        >
          ✕ Close
        </button>

        <div className="flex flex-col gap-6 mt-10 text-center text-2xl">
          {navbarData.map((item, index) => (
            <Link
              key={index}
              to={item.path}
              className='text-gray-300 hover:text-white'
              onClick={() => setShowOverlay(false)}
            >
              {item.name}
            </Link>
          ))}
        </div>

      </div>
    </div>
  )
}

export default NavOverlay
