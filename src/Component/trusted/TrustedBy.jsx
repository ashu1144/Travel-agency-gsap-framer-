import React from 'react'
import { motion } from "framer-motion";
import imgBook from '../../assets/Booking.png'
const TrustedBy = () => {

  const company_logos = [imgBook,imgBook,imgBook,imgBook]

  return (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6}}
        viewport={{ once: true }}
        id='trustedBy'

     className='flex flex-col items-center px-4 sm:px-12 xl:px-40 gap-5 py-20 text-gray-700 dark:text-white/80 max-sm:py-0 '>
        <motion.h3
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5,}}
        viewport={{ once: true }} 
        className='font-semibold'>Trusted by Leading Componies</motion.h3>
        
        <motion.div
        initial="hidden"
        whileInView="visible"
        transition={{staggerChildren:0.1}}
        viewport={{ once: true }}

         className='flex items-center justify-center gap-10 flex-wrap  '>
            {company_logos.map((el, index)=>(<motion.img
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.5 }}
            viewport={{ once: true }}
             key={index} src={el} className=' w-30 dark:drop-shadow-xl'></motion.img>))}
        </motion.div>

    </motion.div>
  )
}

export default TrustedBy