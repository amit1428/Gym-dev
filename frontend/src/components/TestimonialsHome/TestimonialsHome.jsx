import React, { useState } from "react";
import {
  FaQuoteLeft,
  FaQuoteRight,
  FaChevronCircleLeft,
  FaChevronCircleRight,
} from "react-icons/fa";
import { MdStarRate } from "react-icons/md";

const TestimonialsHome = () => {
  const testimonials = [
    {
      quote:
        "FitLife completely transformed my fitness journey. The trainers are knowledgeable and the community is so supportive!",
      author: "Amit Jadhav",
      role: "Member Since 2024",
      image: "",
      rating: 5,
    },
    {
      quote:
        "I've tried many gyms, but Royal Fitness stands out with its premium equipment and excellent class variety. Worth every Penny!",
      author: "Rahul Shinde",
      role: "Member Since 2020",
      image: "",
      rating: 5,
    },
    {
      quote:
        "The personal traning at Royal Fitness helped me achieve results I never thought possible.I'm stronger and healthier than ever.",
      author: "Adity Salunkhe",
      role: "Member Since 2018",
      image: "",
      rating: 4,
    },
    {
      quote:
        "As a busy professional, the 24/7 access and variety of quick, effective classes make FitLife perfect for my schedule.",
      author: "Rutik Nalawade",
      role: "Member Since 2017",
      image: "",
      rating: 5,
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex(
      (prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length
    );
  };

  const renderStart = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <MdStarRate
        key={index}
        className={`h-5 w-5 ${
          index < rating ? "text-yellow-400" : "text-gray-300"
        }`}
      />
    ));
  };

  return (
    <div className="bg-gradient-to-b from-black via-gray-900 to-black py-12 px-4 md:px-8 lg:px-16">
      <div className="text-center mb-10">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold bg-gradient-to-r from-white via-green-400 to-white text-transparent bg-clip-text">
          What Our Members Say
        </h2>
        <div className="text-lg text-gray-400 mt-3">
          Don't just Take our word for it- hear from our satisfied members.
        </div>
      </div>

      <div className="relative">
        <div className="flex flex-col md:flex-row items-center bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="w-ull md:w-1/3 p-8">
            <div className=" aspect-square rounded-full overflow-hidden w-32 h-32 mx-auto mb-6 border-4 border-red-100">
              <img
                src={testimonials[activeIndex].image}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>

            {/* Reviews Section */}

            <div className="text-center">
              <div className="flex justify-center mb-12">
                {renderStart(testimonials[activeIndex].rating)}
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-1">
                {testimonials[activeIndex].author}
              </h4>
              <p className="text-gray-500">{testimonials[activeIndex].role}</p>
            </div>
          </div>

          <div className="w-full md:w-2/3 bg-gradient-to-r from-red-100 via-amber-200 to-gray-100 p-8 md:p-12">
            <FaQuoteLeft />
            <p className="text-xl md:text-2xl text-gray-700 italic mb-8 mt-4">
              {testimonials[activeIndex].quote}
            </p>
            <FaQuoteRight />
          </div>
        </div>

        {/* Navigation add option */}
        <div className="mt-10 flex flex-col items-center space-y-6">
          <div className="flex items-center space-x-4">
            <button
              className="p-2 rounded-full bg-white shadow hover:shadow-md transition duration-300 "
              onClick={prevTestimonial}
            >
              <FaChevronCircleLeft />
            </button>

            <button
              className="p-2 rounded-full bg-white shadow hover:shadow-md transition duration-300"
              onClick={nextTestimonial}
            >
              <FaChevronCircleRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialsHome;
