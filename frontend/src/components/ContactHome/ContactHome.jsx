import React from "react";
import { FiMapPin } from "react-icons/fi";
import { IoIosMail } from "react-icons/io";
import { FaPhoneAlt } from "react-icons/fa";
import {
  FaFacebook,
  FaInstagram,
  FaYoutube,
  FaLinkedin,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const ContactHome = () => {
  return (
    <div>
      <div className="bg-gradient-to-b from-black via-gray-800 to-black py-12 ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* --- heading section --- */}
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold bg-gradient-to-r from-white via-orange-800 to-white text-transparent bg-clip-text">
              Contact Us
            </h2>
            <p className=" mt-4 text-gray-300 text-sm sm:text-base lg:text-lg font-light">
              Have a question or want to learn more? Reach Out to our team
            </p>
          </div>

          <div className="w-full  lg:max-w-5xl grid grid-cols-1  lg:grid-cols-2 gap-8">
            {/* Address section */}
            <div className="bg-gray-900 p-6 rounded-2xl shadow-lg ">
              <h2 className="text-3xl lg:text-4xl font-bold text-transparent bg-clip-text bg-text-transparent bg-gradient-to-r from-blue-400 to-purple-600 mb-6">
                Get in Touch
              </h2>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <FiMapPin className="w-6 h-6 text-blue-400" />
                  <p className="text-lg font-medium  text-white">
                    Royal Fitness Sector-1e Kalamboli
                  </p>
                </div>
                <div className="flex items-center space-x-3">
                  <FaPhoneAlt className="w-6 h-6 text-blue-400" />
                  <p className="text-lg font-medium text-white">
                    +91 7887535425
                  </p>
                </div>
                <div className="flex items-center space-x-3 ">
                  <IoIosMail className="w-6 h-6  text-blue-400" />
                  <p className=" font-medium text-white ">
                    Royalfitness@gmail.com
                  </p>
                </div>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-transparent bg-clip-text bg-text-transparent bg-gradient-to-r from-blue-400 to-purple-600 mb-6 mt-10">
                Follow Us
              </h2>

              <div>
                <div className="space-x-5">
                  <a
                    href=""
                    className="text-blue-700 hover:text-gray-400  transition duration-300  mt-5 " 
                  >
                    
                    <FaFacebook className="w-10 h-10"/>
                  </a>

                  <a
                    href=""
                    className=" text-pink-500 hover:text-gray-400 transition duration-300  mt-5"
                  >
                    <FaInstagram className="w-10 h-10"/>
                  </a>

                  <a
                    href=""
                    className="text-red-600 hover:text-gray-400 transition duration-300  mt-5"
                  >
                    <FaYoutube className="w-10 h-10"/>
                  </a>

                  <a
                    href=""
                    className="text-blue-600 hover:text-gray-400 transition duration-300  mt-5"
                  >
                    <FaLinkedin className="w-10 h-10"/>
                  </a>

                  <a
                    href=""
                    className="text-black hover:text-gray-400 transition duration-300  mt-5"
                  >
                   
                    <FaXTwitter  className="w-10 h-10"/>
                  </a>
                </div>
              </div>
            </div>
            {/* --Contact Form-- */}
            <form action="" className="bg-gray-900 p-6 rounded-2xl space-y-6">
              <h2 className="text-3xl lg:text-4xl font-bold text-transparent bg-clip-text bg-text-transparent bg-gradient-to-r from-blue-400 to-purple-600 mb-6">
                Send Us a Message
              </h2>
              <div>
                <label className=" block text-sm font-medium mb-2 text-white">
                  Your Name
                </label>
                <input
                  type="text"
                  placeholder="Enter Your Name"
                  className=" w-full p-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 text-white"
                />
              </div>

              <div>
                <label className=" block text-sm font-medium mb-2 text-white">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Enter Your Email"
                  className=" w-full p-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 text-white"
                />
              </div>

              <div>
                <label className=" block text-sm font-medium mb-2 text-white">
                  Phone Number
                </label>
                <input
                  type="number"
                  placeholder="Enter Your Phone Number"
                  className=" w-full p-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 text-white"
                />
              </div>

              <div>
                <label className=" block text-sm font-medium mb-2 text-white">
                  Message
                </label>
                <textarea
                  rows="4"
                  placeholder="Enter Your Message"
                  className=" w-full p-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 text-white"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full p-3 bg-gradient-to-r from-blue-400 top-6 rounded-lg text-lg font-semibold hover:opacity-90 transition text-white"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactHome;
