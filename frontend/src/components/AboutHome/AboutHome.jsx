import React from "react";
import first from "../../assets/wcu1.jpg";
import second from "../../assets/royalgym.jpeg";
import third from "../../assets/cross.jpeg";

import { GrUserExpert, GrTechnology } from "react-icons/gr";
import { MdNewReleases, MdOutlineWorkspacePremium } from "react-icons/md";
import { RiUserCommunityFill } from "react-icons/ri";
import { GiFlexibleStar } from "react-icons/gi";

const AboutHome = () => {
  return (
    <>
      

      {/* About Section  */}
      <div className="bg-gradient-to-b from-black via-gray-800 to-black py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* --- heading section --- */}
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold bg-gradient-to-r from-pink-300 via-indigo-300 to-teal-300 text-transparent bg-clip-text">
              About Royal Fitness
            </h2>
          </div>
        </div>

        {/* content Section */}
        <div className="flex flex-col lg:flex-row items-start gap-12">
          {/* left Section */}
          <div className="lg:w-1/2 w-full">
            <div className="  gap-8 -ml-2 sm:-ml-4 lg:-ml-6 xl:-ml-8">
              <p className=" mt-4 ml-10 mr-10 text-gray-300 items-center justify-center text-sm sm:text-base lg:text-lg font-light lg:pl-7 ">
                Founded in 2015 Royal Fitness is a premier gym dedicated to
                transforming lives through fitness. With state-of-the-art
                equipment, expert trainers, and a supportive community, we
                provide personalized training programs for all fitness levels.
                Our commitment to excellence ensures you achieve your goals
                while enjoying a premium fitness experience.
                <br />
                We believe that fitness is not just a physical journey, but a mental and emotional one too. Our holistic approach combines strength training, cardio, flexibility work, and mindfulness to help you become the best version of yourself.
              </p>
            
             <p className=" mt-4  text-gray-300  text-sm sm:text-base lg:text-lg font-light lg:pl-6 ">
                 <h2 className="text-2xl sm:text-xl lg:text-4xl items-center font-extrabold bg-gradient-to-r from-pink-300 via-indigo-300 to-teal-300 
                 pl-11 py-5
                 text-transparent bg-clip-text">
              🏋️ Perfect for those who see the gym as their second home

            </h2>
            </p>
               <p className=" mt-4  text-gray-300  text-sm sm:text-base lg:text-lg font-light lg:pl-6 ">
                 <h2 className="text-2xl sm:text-xl lg:text-4xl items-center font-extrabold bg-gradient-to-r from-pink-300 via-indigo-300 to-teal-300 
                 pl-11 py-5
                 text-transparent bg-clip-text">
                🔥Emphasizes passion and pushing boundaries

            </h2>
            </p>
            </div>
          </div>

          {/* Right Section */}
            
          <div className=" lg:w-1/2 w-full">
            <div className=" grid grid-cols-1 lg:grid-cols-2 gap-6 pr-2 pl-2">
               <div className="w-full pr-2 pl-2 flex gap-10">
                
                <img
                  src={second}
                  alt="img3"
                  loading="lazy"
                  className="w-full h-full object-cover rounded-lg shadow-lg border border-gray-700 hover:scale-105 transition-transform duration-300 lg:size-700px " 
                />
                
              </div>
               <img
                  src={third}
                  alt="img3"
                  loading="lazy"
                  className="w-full h-full object-cover rounded-lg shadow-lg border border-gray-700 hover:scale-105 transition-transform duration-300 lg:size-700px " 
                />
              </div>
            </div>
        </div>
      </div>
    </>
  );
};

export default AboutHome;
