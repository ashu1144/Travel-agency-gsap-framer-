import React, { useState } from 'react'
import logo from '../../assets/Vector(2).png'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className='w-full max-w-[80vw] m-auto nav-bar relative'>
      <div className='flex justify-between items-center p-4 sm:p-5'>
        {/* Logo */}
        <div className='flex items-center justify-center gap-2'>
          <img src={logo} alt="Travelo Logo" className='w-8 sm:w-10' />
          <span className='text-xl sm:text-2xl font-bold'>Travelo</span>
        </div>

        {/* Desktop Navigation - Hidden on mobile */}
        <div className='hidden md:flex gap-8 lg:gap-20 items-center justify-between text-sm font-light'>
          <a className='cursor-pointer hover:underline font-semibold hover:text-purple-600 transition-colors'>Home</a>
          <a className='cursor-pointer hover:underline font-semibold hover:text-purple-600 transition-colors'>Discovery</a>
          <a className='cursor-pointer hover:underline font-semibold hover:text-purple-600 transition-colors'>Special Deals</a>
          <a className='cursor-pointer hover:underline font-semibold hover:text-purple-600 transition-colors'>Support</a>
        </div>

        {/* Desktop Auth Buttons - Hidden on mobile */}
        <div className='hidden md:flex text-sm font-light gap-4 lg:gap-10'>
          <button className='font-semibold hover:text-purple-600 hover:scale-105 transition-all duration-300 transform'>Login</button>
          <button className='font-semibold bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 hover:scale-105 hover:shadow-lg transition-all duration-300 transform'>Sign Up</button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className='md:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1 relative z-50'
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span className={`block w-6 h-0.5 bg-gray-800 transition-transform duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-gray-800 transition-opacity duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-gray-800 transition-transform duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className='md:hidden absolute top-full left-0 right-0 bg-white shadow-lg border-t z-40'>
          <div className='flex flex-col p-4 space-y-4'>
            <a 
              className='py-2 text-gray-800 hover:text-purple-600 font-semibold border-b border-gray-100 transition-colors'
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </a>
            <a 
              className='py-2 text-gray-800 hover:text-purple-600 font-semibold border-b border-gray-100 transition-colors'
              onClick={() => setIsMenuOpen(false)}
            >
              Discovery
            </a>
            <a 
              className='py-2 text-gray-800 hover:text-purple-600 font-semibold border-b border-gray-100 transition-colors'
              onClick={() => setIsMenuOpen(false)}
            >
              Special Deals
            </a>
            <a 
              className='py-2 text-gray-800 hover:text-purple-600 font-semibold border-b border-gray-100 transition-colors'
              onClick={() => setIsMenuOpen(false)}
            >
              Support
            </a>
            
            <div className='flex flex-col gap-3 pt-4'>
              <button 
                className='py-2 px-4 text-purple-600 border border-purple-600 rounded-lg hover:bg-purple-50 hover:scale-105 hover:shadow-md font-semibold transition-all duration-300 transform'
                onClick={() => setIsMenuOpen(false)}
              >
                Login
              </button>
              <button 
                className='py-2 px-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 hover:scale-105 hover:shadow-lg font-semibold transition-all duration-300 transform'
                onClick={() => setIsMenuOpen(false)}
              >
                Sign Up
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Navbar