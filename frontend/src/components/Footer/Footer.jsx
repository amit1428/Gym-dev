import React from "react";

import {
  FaFacebook,
  FaInstagram,
  FaYoutube,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b bg-gray-900 text-white font-poppins">
      <div className="container mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* ---Brand Section--- */}
        <div>
          <h1 className="text-3xl text-transparent bg-clip-text bg-text-transparent bg-gradient-to-r from-purple-400 to-blue-500 font-extrabold tracking-wider">
            Royal Fitness Gym
          </h1>
          <p className=" mt-4 leading-relaxed">
            Empowering lives through fitness.Join us on a journey to achieve a
            healtheir and stronger version of you.
          </p>

          <div className="flex space-x-4">
            <a
              href=""
              className="text-gray-400 hover:text-white transition duration-300  mt-5"
            >
              <FaFacebook />
            </a>

            <a
              href=""
              className="text-gray-400 hover:text-white transition duration-300  mt-5"
            >
              <FaInstagram />
            </a>

            <a
              href=""
              className="text-gray-400 hover:text-white transition duration-300  mt-5"
            >
              <FaYoutube />
            </a>

            <a
              href=""
              className="text-gray-400 hover:text-white transition duration-300  mt-5"
            >
              <FaLinkedin />
            </a>

            <a
              href=""
              className="text-gray-400 hover:text-white transition duration-300  mt-5"
            >
              <FaTwitter />
            </a>
          </div>
        </div>

        {/* ---Navigation Links--- */}
        <div>
          <h2 className="text-2xl text-transparent bg-clip-text bg-text-transparent bg-gradient-to-r from-purple-400 to to-blue-500 font-semibold">
            Quick Link
          </h2>
          <ul className=" mt-4 space-y-2">
            <li>
              <a
                href="#home"
                className=" cursor-pointer hover:underline hover:text-pink-500"
              >
                Home
              </a>
            </li>

            <li className="text-gray-600">
              <a
                href="#about"
                className=" cursor-pointer hover:underline hover:text-pink-500"
              >
                About
              </a>
            </li>

            <li className="text-gray-600">
              <a
                to="#classes"
                className=" cursor-pointer hover:underline hover:text-pink-500"
              >
                Classes
              </a>
            </li>

            <li className="text-gray-600">
              <a
                to="#pricing"
                className=" cursor-pointer hover:underline hover:text-pink-500"
              >
                Pricing
              </a>
            </li>

            <li className="text-gray-600">
              <a
                to="#trainers"
                className=" cursor-pointer hover:underline hover:text-pink-500"
              >
                Trainers
              </a>
            </li>

            <li className="text-gray-600">
              <a
                to="#contact"
                className=" cursor-pointer hover:underline hover:text-pink-500"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* ---Working Hours--- */}
        <div>
          <h2 className="text-2xl text-transparent bg-clip-text bg-text-transparent bg-gradient-to-r from-purple-400 to to-blue-500 font-semibold">
            Working Hours
          </h2>
          <ul>
            <li className="text-gray-400">
              Monday - Friday: 5:00 AM - 11:00 PM
            </li>
            <li className="text-gray-400">Saturday : 6:00 AM - 10:00 PM</li>
            <li className="text-gray-400">Sunday : Holiday</li>
          </ul>
        </div>
      </div>

      <div className="py-6 border-t border-gray-800 text-center">
        <p className="text-gray-400 text-sm">
            &copy;2025 acoder404.All rights reserved.
        </p>
         <p>
            <a href="/terms">Terms</a> | <a href="/privacy">Privacy</a>
          </p>
      </div>
    </footer>
  );
};

export default Footer;
