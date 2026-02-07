import React from 'react'
import first from "../../assets/gym.jpeg";
import second from "../../assets/award.jpeg";
import third from "../../assets/Royal.jpeg";

import { GrUserExpert, GrTechnology } from "react-icons/gr";
import { MdNewReleases, MdOutlineWorkspacePremium } from "react-icons/md";
import { RiUserCommunityFill } from "react-icons/ri";
import { GiFlexibleStar } from "react-icons/gi";
const FeatureHome = () => {
  return (
    <div>
        <div className="bg-gradient-to-b from-black via-gray-800 to-black py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* --- heading section --- */}
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold bg-gradient-to-r from-blue-400 via-red-400 to-teal-300 text-transparent bg-clip-text">
              Why Choose Us
            </h2>
            <p className=" mt-4 text-gray-300 text-sm sm:text-base lg:text-lg font-light">
              Discover why we stand out with quality, commitment and results.
            </p>
          </div>
        </div>

        {/* ---- Content Section --- */}
        <div className="flex flex-col lg:flex-row items-start gap-12">
          {/* --- Left Section --- */}
          <div className="lg:w-1/2 w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 -ml-2 sm:-ml-4 lg:-ml-6 xl:-ml-8">
              {[
                {
                  icon: <GrUserExpert />,
                  title: "Expert Trainers",
                  text: "Highly qualified trainers to help you achieve your fitness goals.",
                },
                {
                  icon: <MdNewReleases />,
                  title: "Modern Equipment",
                  text: "Access to state-of-the-art fitness machines and tools.",
                },
                {
                  icon: <MdOutlineWorkspacePremium />,
                  title: "Award Winning",
                  text: "Recognized for excellence in fitness services and results.",
                },
                {
                  icon: <RiUserCommunityFill />,
                  title: "Community Driven",
                  text: "A supportive community that motivates and pushes you forward.",
                },
                {
                  icon: <GrTechnology />,
                  title: "Latest Technology",
                  text: "Experience fitness equipment featuring the latest technology.",
                },
                {
                  icon: <GiFlexibleStar />,
                  title: "Flexible Plans",
                  text: "Membership plans tailored to fit your schedule and budget.",
                },
              ].map((box, index) => (
                <div
                  key={index}
                  className="relative flex flex-col justify-center items-center space-x-4 p-6 mr-6 ml-11 bg-gradient-to-r from-pink-100 via-purple-100 to-indigo-100 text-gray-800 rounded-xl shadow-lg hover:scale-105 transition-transform duration-300"
                >
                  <h4 className="text-2xl  p-1 rounded-full">{box.icon}</h4>
                  <h4 className="font-extrabold text-lg sm:text-xl text-center">
                    {box.title}
                  </h4>
                  <p className="text-sm sm:text-md font-light text-center">
                    {box.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* --- Right Section --- */}
          <div className=" lg:w-1/2 w-full">
            <div className=" grid grid-cols-1 lg:grid-cols-2 gap-6 pr-2 pl-2">
              {/* ---Two Vertical Img-- */}
              <div className="grid grid-rows-2 gap-6">
                <img
                  src={first}
                  alt="img1"
                  loading="lazy"
                  className="w-full h-full object-cover rounded-lg shadow-lg border border-gray-700 hover:scale-105 transition-transform duration-300"
                />

                <img
                  src={second}
                  alt="img2"
                  loading="lazy"
                  className="w-full h-full object-cover rounded-lg shadow-lg border border-gray-700 hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/*--- Horiziontal img --- */}
              <div className="w-full pr-2 pl-2">
                <img
                  src={third}
                  alt="img3"
                  loading="lazy"
                  className="w-full h-full object-cover rounded-lg shadow-lg border border-gray-700 hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FeatureHome