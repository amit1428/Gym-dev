import React, { useState } from "react";
import { GiLaurelCrown } from "react-icons/gi";
import {  NavLink } from "react-router-dom";
import logo from '../../assets/logo.png'
const Navbar = () => {

  const [isOpen,setIsOpen] = useState(false);
  // const navigate = useNavigate()
  // const [shpwLoginModal,setShowLoginModal] = useState(false);

  const navLinks = [
    { name: "Home", to: "/" },
    { name: "Features", to: "/Features" },
    { name: "About", to: "/about" },
    { name: "Classes", to: "/classes" },
    { name: "Pricing", to: "/pricing" },
    { name: "Trainers", to: "/trainers" },
    {name:'Gallery', to:'/gallery'},
    { name: "Testimonials", to: "/testimonials" },
    { name: "Contact", to: "/contact" },
  ];

  return (
    <nav className="bg-gradient-to-l from-orange-200 to-white border-b-8 border-amber-700/20 shadow-neutral-500/30 sticky top-0 z-50 shadow-[0_25px_50px_-12px] font-vibes group/nav overflow-x-hidden overflow-y-hidden">
      {/* main nav continer */}

      <div className="max-w-7xl mx-auto px-4 relative">
        <div className="flex justify-between items-center h-16 md:h-18 lg:h-20">
          {/* logo */}
          <div className=" flex-shrink-0 flex items-center space-x-2 group relative md:-translate-x-4 lg:-translate-x-6 ml-0 md:ml-2">
            <div className="absolute -inset-4 bg-black/15 rounded-full blur-xl opacity-0 group-hover/nav:opacity-100 transition-opacity duration-300" />

            {/* <GiLaurelCrown className=" text-4xl md:text-5xl lg:text-6xl text-shadow-black-20 transition-all group-hover:rotate-12 group-hover:text-amber-700 hover:drop-shadow-[0_0_15px] hover:drop-shadow-500/50" /> */}

            <div className=" flex flex-col relative ml-2 max-w-[140px] md:max-w-[160px] lg:max-w-none">
              <NavLink
                to="/"
                className="text-2xl md:text-xl lg:text-4xl bg-gradient-to-r from-red-600 to-black bg-clip-text text-transparent font-bold tracking-wider drop-shadow-[0_2px_2px] drop-shadow-blue-300 -translate-x-2 truncate md:truncate-none"
              >
                {/* ROYAL FITNESS */} <img src={logo} alt="Royallogo" className="h-20" />
              </NavLink>

              <div className="h-[3px] bg-gradient-to-r from-amber-600/10 via-amber-400 to-amber-600/10 w-full mt-1 ml-1 shadow-[0_2px_5px] shadow-amber-500/20"></div>
            </div>
          </div>

          {/* === DESKTOP MENU === */}

          <div className="hidden md:flex items-center space-x-2 md:space-x-1 lg:space-x-4 flex-1 justify-end">
             {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.to}
                className={({
                  isActive
                }) => `group px-3 md:px-3 lg:px-4 py-2 md:py-2 lg:py-3 text-sm md:text-[15px] lg:text-base relative transition-all duration-300 flex items-center hover:bg-blue-900/20 rounded-2xl   
                ${
                  isActive
                    ? "shadow-[inset_0_0_15px] shadow-amber-500/20"
                    : "border-amber-900/30 hover:border-amber-600/50"
                } shadow-md shadow-amber-900/20`}
              >
                 <span className="text-black group-hover:text-red-700 relative">
                  {link.name}

                  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-orange-950 transition-all group-hover:w-full" />
                </span>
              </NavLink> ))}


              {/* Button of Join Now  */}
               <div className=" md:px-2 lg:flex md:flex items-center space-x-1 "><a href="#join" className={`ml-3 px-6 py-2 rounded-2xl font-medium text-sm bg-red-600 border-black border-2 text-white duration-300 transform hover:translate-y-[-2px]  hover:bg-amber-400/40 hover:text-black relative md: lg:px-4  lg:py-3  `}>Join Now</a></div>
          </div>

        
          {/* === MOBILE MENU BUTTON === */}
           <div className="md:hidden flex items-center mr-2">
            <button
              className="text-amber-500 hover:text-amber-300 focus:outline-none transition-all p-2 rounded-xl border-2 border-amber-900/30 hover:border-amber-600/50 relative shadow-md shadow-amber-900/20 hover:shadow-lg hover:shadow-amber-500/30"
              onClick={() => setIsOpen(!isOpen)}
            >
              <div className="space-y-2 relative">
                <span
                  className={` block w-6 h-[2px] bg-current transition-all
                  ${isOpen ? "rotate-45 translate-y-[7px]" : " "}`}
                />
                <span
                  className={`block w-6 h-[2px] bg-current ${
                    isOpen ? "opacity-0" : " "
                  }`}
                />
                <span
                  className={` block w-6 h-[2px] bg-current transition-all
                  ${isOpen ? "-rotate-45 -translate-y-[7px]" : " "}`}
                />
              </div>
            </button>
          </div>
        </div>
      </div>

     {/* === Mobile Navigation === */}

      {isOpen && (
        <div className="md:hidden bg-transparent border-t-4 border-amber-900/40 relative shadow-lg shadow-amber-900/30 w-full">
          <div className=" px-4 py-4 space-y-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-3 text-sm rounded-xl transition-all items-center ${
                    isActive
                      ? "bg-blue-400/20 text-orange-900"
                      : "text-black font-bold hover:bg-gray-600/20 "
                  } border-2 ${
                    isActive ? "border-amber-600/50" : "border-amber-900/30"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <div className=" md:px-2 lg:flex md:flex items-center space-x-1 "><a href="#join" className={`ml-3 px-6 py-2 rounded-2xl font-medium text-sm bg-red-600 border-black border-2 text-white duration-300 transform hover:translate-y-[-2px]  hover:bg-blue-300 hover:text-black relative md: lg:px-4 lg:py-3 flex items-center justify-center`}>Join Now</a></div>
          </div>
        </div>
      )}

      {/* Login Modal Component Here */}
       
    </nav>
  );
};

export default Navbar;
// ghnj