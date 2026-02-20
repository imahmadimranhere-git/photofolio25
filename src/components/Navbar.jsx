import React, { useState } from 'react'
import { HiOutlineViewList } from "react-icons/hi"
import { FaCameraRetro } from 'react-icons/fa6'
import { iconData, navbarData } from '../data/navbar-list'
import { Link } from "react-router-dom"
import NavOverlay from './NavOverlay'

const Navbar = () => {
  const [showOverlay, setShowOverlay] = useState(false)

  return (
    <>
      {showOverlay && <NavOverlay setShowOverlay={setShowOverlay} />}

      {/* Increased padding and added min-height */}
      <div className='flex justify-between px-6 py-5 lg:px-10 lg:py-6 items-center bg-black border-b border-gray-800'>
        
        {/* Logo - Made bigger */}
        <div className="flex items-center gap-3">
          <FaCameraRetro className="text-2xl lg:text-3xl text-green-500" />
          <h3 className='text-2xl lg:text-3xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent'>
            Photofolio
          </h3>
        </div>

        {/* Desktop Menu - Bigger text */}
        <ul className='hidden lg:flex gap-8'>
          {navbarData.map((item, index) => (
            <Link
              key={index}
              className='text-gray-300 hover:text-green-500 text-lg font-medium transition-colors duration-300'
              to={item.path}
            >
              {item.name}
            </Link>
          ))}
        </ul>

        {/* Icons + Mobile Menu Button */}
        <div className='flex items-center gap-5 lg:gap-6'>
          {iconData.map((item, index) => (
            <a
              key={index}
              className='text-2xl lg:text-3xl text-gray-300 hover:text-green-500 transition-colors duration-300'
              href={item.path}
              target='_blank'
              rel="noreferrer"
            >
              {item.icon}
            </a>
          ))}

          {/* Mobile Menu Button - Bigger */}
          <div
            className="lg:hidden text-3xl cursor-pointer text-gray-300 hover:text-green-500 transition-colors duration-300"
            onClick={() => setShowOverlay(true)}
          >
            <HiOutlineViewList />
          </div>
        </div>
      </div>
    </>
  )
}

export default Navbar