import React, { useState } from "react";
import offer from "../../assets/offer.jpeg";
import offer1 from "../../assets/offer1.jpeg"

const PricingHome = () => {
  const [isYearly, setIsYearly] = useState(false);

  const plans = [
    {
      name: "Beginner Plan",
      monthly: 700,
      yearly: 6000,
      description: "Best for beginners to start their fitness journey.",
      features: [
        { text: "Access to basic equipment", available: true },
        { text: "One personal training session", available: true },
        { text: "Dietary consultation", available: false },
        { text: "Access to premium classes", available: false },
      ],
    },
    {
      name: "Premium Plan",
      monthly: 800,
      yearly: 8500,
      description: "Perfect for advanced users with extra perks.",
      features: [
        { text: "Access to  equipment", available: true },
        { text: "Weekly personal training ", available: true },
        { text: "Dietary consultation", available: false },
        { text: "Access to premium classes", available: true },
      ],
    },
    {
      name: "Pro Plan",
      monthly: 1000,
      yearly: 10800,
      description: "Ideal for professionals aiming for peak performance.",
      features: [
        { text: "Unlimited gym access", available: true },
        { text: "Daily personal training ", available: true },
        { text: "Advanced Dietary consultation", available: true },
        { text: "Exclusive to premium classes", available: true },
      ],
    },
  ];

  return (
    <div className="bg-gradient-to-b from-black via-gray-900 to-black py-12 px-4 md:px-8 lg:px-16">
      <div className="text-center mb-10">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold bg-gradient-to-r from-white via-amber-400 to-white text-transparent bg-clip-text">
          Membership Plans
        </h2>
        <div className="text-lg text-gray-400 mt-3">
          Choose the plan fits you best.
        </div>
      </div>

      {/* ---Toggle BUtton--- */}

      <div className="flex justify-center gap-4 mb-12">
        <button
          className={`px-6 py-3 rounded-full font-semibold text-lg ${
            !isYearly ? "bg-purple-600 text-white" : "bg-gray-700 text-gray-300"
          }`}
          onClick={() => setIsYearly(false)}
        >
          Monthly
        </button>

        <button
          className={`px-6 py-3 rounded-full font-semibold text-lg ${
            isYearly ? "bg-purple-600 text-white" : "bg-gray-700 text-gray-300"
          }`}
          onClick={() => setIsYearly(true)}
        >
          Yearly
        </button>
      </div>

      {/* ---Pricing Card---
       */}
      <div className="flex flex-wrap justify-center gap-6">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`relative border-4 hover:shadow-2xl hover:border-purple-600 max-w-sm w-full bg-gray-800 p-8 rounded-2xl shadow-lg transform transition-all duration-500 ${
              index === 1
                ? "hover:scale-105 border-4 bg-gray-700"
                : "border-2 border-gray-700"
            } hover:scale-105 hover:shadow-2xl hover:border-purple-500`}
          >
            <h3 className=" text-2xl font-bold mb-4 text-white">{plan.name}</h3>
            <p className=" text-lg text-gray-400 mb-6">{plan.description}</p>
            <p className="text-4xl font-extrabold text-white mb-4">
              ₹{isYearly ? plan.yearly : plan.monthly} {""}
              <span className=" text-lg font-medium text-gray-400">
                /{isYearly ? "Year" : "Month"}
              </span>
            </p>
            <ul className=" space-y-3 mb-6">
              {plan.features.map((feature, i) => (
                <li key={i} className=" flex items-center gap-3">
                  {feature.available ? (
                    <span className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white">
                      &#x2713;
                    </span>
                  ) : (
                    <span className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white">
                      &#x2717;
                    </span>
                  )}
                  <span className="text-gray-300 ">{feature.text}</span>
                </li>
              ))}
            </ul>

            <button className=" w-full bg-purple-600 text-white py-3 rounded-full font-semibold text-lg hover:bg-purple-700 transition duration-300">
              Choose Plan
            </button>
          </div>
        ))}

        {/* --- Right Section --- */}

        <div className=" lg:w-1/2 w-full">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold bg-gradient-to-r from-white via-orange-800 to-white text-transparent bg-clip-text flex justify-center mb-10">
            Special Offers
          </h2>

          <div className=" grid grid-cols-1 lg:grid-cols-2 gap-6 pr-2 pl-2">
            {/* ---Two Vertical Img-- */}
           <div className="w-full pr-2 pl-2">
              <img
                src={offer}
                alt="img3"
                loading="lazy"
                className="w-full h-full object-cover rounded-lg shadow-lg border border-gray-700 hover:scale-105 transition-transform duration-300"
              />
            </div>

            

            {/*--- Horiziontal img --- */}
            <div className="w-full pr-2 pl-2">
              <img
                src={offer1}
                alt="img3"
                loading="lazy"
                className="w-full h-full object-cover rounded-lg shadow-lg border border-gray-700 hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingHome;
