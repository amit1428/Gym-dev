import React from 'react'
import { FaDumbbell,FaHeartPulse } from "react-icons/fa6";
import { FaRunning,FaPlayCircle,FaMedal, FaThumbsUp,FaUsers,FaCertificate   } from "react-icons/fa";
import bgimage from '../../assets/mainimage.png';

const Banner = () => {
  return (
            <div>
          {/* Banner Section */}
          <div className="relative  bg-black overflow-hidden flex flex-col lg:flex-row
           items-center justify-center lg:justify-between h-screen">

            {/* Content section */}

            <div className='relative z-10 flex flex-col justify-center items-start px-6 sm:px-10 lg:px-20 text-white bg-gradient-to-r from-black via-transparent h-full w-full lg:w-1/2'>
            <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 animate-slideInLeft text-center lg:text-left'>
              Transform Your Body, <span className='text-yellow-500'>Transform Your Life</span>
            </h1>
            <p className='text-sm sm:text-base md:text-lg lg:text-xl mb-8 animate-slideInLeft delay-200 text-center lg:text-left'>
              Join thousands of members achieving their fitness goals with expert training and state-of-the-art equipment.Push your limits every day and embrace a healthier lifestyle today! 
            </p>


            {/* Icons section  */}
            <div className='flex flex-wrap sm:flex-row gap-4 justify-center lg:justify-start mb-8 animate-fadeIn delay-400'>
              <div className='flex items-center gap-3 group'>
               <FaDumbbell className='text-yellow-500 text-2xl sm:text-3xl transition-transform transform group-hover:rotate-12 group-hover:scale-110'/>
               <span className='text-sm sm:text-lg font-medium'>
                Strength Training
               </span>
              </div>

               <div className='flex items-center gap-3 group'>
               < FaHeartPulse className='text-yellow-500 text-2xl sm:text-3xl transition-transform transform group-hover:rotate-12 group-hover:scale-110'/>
               <span className='text-sm sm:text-lg font-medium'>
                Cardio Fitness
               </span>
              </div>

               <div className='flex items-center gap-3 group'>
               <FaRunning l className='text-yellow-500 text-2xl sm:text-3xl transition-transform transform group-hover:rotate-12 group-hover:scale-110'/>
               <span className='text-sm sm:text-lg font-medium'>
                Edurance
               </span>
              </div>
            </div>

            {/* Button Section */}
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-6">
              <button className=' px-4 sm:px-6 py-2 sm:py-3 bg-yellow-400 text-black font-semibold rounded-full shadow-md hover:bg-amber-500 transition-transform transform hover:scale-105 delay-600'>
                Get Started
              </button>
              <button className=' px-4 sm:px-6 py-2 sm:py-3 bg-white text-black font-semibold rounded-full shadow-md hover:bg-gray-100 transition-transform transform hover:scale-105 delay-700 flex items-center gap-2'>
                <FaPlayCircle className=' text-black text-xl'/>  Watch Demo
              </button>

              
            </div>
            </div>

            {/* Background Image */}
            <div className=' absolute top-0 right-0 h-[700px] w-full lg:w-1/2 flex justify-center items-center mt-10'>
              <img src={bgimage} alt="BannerImage" className='h-full w-full object-contain opacity-80 animate-zoomInSlow' />
            </div>
          </div>
          {/* ---New Section--- */}
          <div className='bg-black py-12 sm:py-16 text-white'>
            <div className=' container mx-auto px-4 sm:px-8 text-center '>
          <div className=' grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12'>
            <div className='flex flex-col items-center gap-4 animate-fadeIn delay-200'>
              <FaMedal className='text-yellow-500 text-3xl sm:text-4xl'/>
              <span className='text-sm sm:text-lg md:text-xl font-semibold'>10+ Years of Services</span>
            </div>

            <div className='flex flex-col items-center gap-4 animate-fadeIn delay-400'>
              <FaCertificate className='text-yellow-500 text-3xl sm:text-4xl'/>
              <span className='text-sm sm:text-lg md:text-xl font-semibold'>20+ Certified Trainers</span>
            </div>

             <div className='flex flex-col items-center gap-4 animate-fadeIn delay-600'>
              <FaUsers  className='text-yellow-500 text-3xl sm:text-4xl'/>
              <span className='text-sm sm:text-lg md:text-xl font-semibold'>5000+ Happy Memers </span>
            </div>

             <div className='flex flex-col items-center gap-4 animate-fadeIn delay-800'>
              < FaThumbsUp className='text-yellow-500 text-3xl sm:text-4xl'/>
              <span className='text-sm sm:text-lg md:text-xl font-semibold'>95% Customer Satisfaction</span>
            </div>
          </div>
            </div>
          </div>
        </div>
  )
}

export default Banner