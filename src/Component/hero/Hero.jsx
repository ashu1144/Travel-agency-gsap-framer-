import React from 'react'
import photo1 from '../../assets/Rectangle3.png'
import photo2 from '../../assets/Rectangle4.png'
import photo3 from '../../assets/Rectangle2.png'
import photo4 from '../../assets/Rectangle5.png'
import plane from '../../assets/vector (1).png'



const Hero = () => {


  return (
    <div className='w-full max-w-[80vw] h-[100vh] m-auto flex justify-between items-center overflow-hidden  max-sm:flex-col-reverse max-sm:pt-8'>
        

        {/* left */}
        <div className='left-container flex flex-col flex-1 items-start max-sm:items-center justify-center h-full max-sm:text-center max-sm:px-4'>
            <h3 className='py-3 bg-zinc-300/30 rounded-2xl shadow-md inline-block w-50 text-center text-pink-500 font-semibold text-sm sm:text-base max-sm:-mt-8'>Explore the world</h3>
            <div className='mt-10 max-sm:mt-6 flex flex-col gap-2'>
                <h1 className='text-[8vw] sm:text-[6vw] md:text-[5vw] leading-[6vw] sm:leading-[5vw] md:leading-[4vw] font-bold'>From</h1>
                <h1 className='text-[8vw] sm:text-[6vw] md:text-[5vw] leading-[6vw] sm:leading-[5vw] md:leading-[4vw] font-bold'>Southeast Asia</h1>
                <h1 className='text-[8vw] sm:text-[6vw] md:text-[5vw] leading-[6vw] sm:leading-[5vw] md:leading-[4vw] font-bold text-pink-500'>To the World.</h1>
            </div>
            <p className='font-light ml-2 max-sm:ml-0 mt-5 max-sm:mt-4 text-gray-600 text-sm sm:text-base'>stay updated with tavel trips, recomendations and latest promps</p>
            <div className='w-full flex flex-col sm:flex-row gap-3 sm:gap-5 ml-2 max-sm:ml-0 mt-5 max-sm:mt-4'>
                <button className='p-2 w-full sm:w-30 h-10 bg-purple-800 text-white rounded-2xl text-sm sm:text-base hover:bg-purple-900 hover:scale-105 hover:shadow-lg transition-all duration-300 transform'>Get started</button>
                <button className='w-full sm:w-30 h-10 border-2 border-purple-800 rounded-2xl text-sm sm:text-base hover:bg-purple-800 hover:text-white hover:scale-105 hover:shadow-lg transition-all duration-300 transform'>Watch Demo</button>
            </div>
        </div>


        {/* right */}
        <div className='w-1/2 max-sm:w-full flex items-center p-4 sm:p-6 md:p-8 lg:p-10 justify-center gap-2 sm:gap-3 md:gap-4 relative max-sm:mt-6'>
            <div className='flex flex-col gap-4 sm:gap-6 md:gap-8 mt-8 sm:mt-12 md:mt-16 lg:mt-20'>
                <img src={photo1} alt="" className='w-32 sm:w-28 md:w-32 lg:w-36 xl:w-40 right-container' />
                <img src={photo2} alt="" className='w-32 sm:w-28 md:w-32 lg:w-36 xl:w-40 right-container' />
            </div>
            <div className='flex flex-col items-center justify-center gap-3 sm:gap-4 md:gap-5 right-container'>
                <img src={photo4} alt="" className='w-32 sm:w-28 md:w-32 lg:w-36 xl:w-40 right-container' />
                <img src={photo3} alt="" className='w-36 sm:w-32 md:w-36 lg:w-40 xl:w-45 right-container' />                
            </div>

            <div>
                <img src={plane} alt="" className='absolute z-999 left-30 sm:left-12 md:left-16 lg:left-20 bottom-8 sm:bottom-12 md:bottom-16 lg:bottom-20 w-8 sm:w-7 md:w-8 lg:w-9 xl:w-10 plane opacity-1'/>
            </div>
        </div>



    </div>
  )
}

export default Hero