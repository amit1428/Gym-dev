import React, { useState } from "react";
import one from "../../assets/YO1.jpg";
const ClassesHome = () => {
  const classCategories = [
    "All",
    "Cardio",
    "Strength",
    "Flexibility",
    "Mind & Body",
  ];

  const [activeCategory, setActiveCategory] = useState("All")

  const classList = [
    {
      name:"HIIT Challenge",
      image:"https://wallpaperaccess.com/full/1897062.jpg",
      category:"Cardio",
      duration:"45 min",
      instructor:"Jagdish Sir",
      time:"Mon, Wed, Fri - 7:00 AM",
    },
     {
      name:"Power Lifting",
      image:"https://c4.wallpaperflare.com/wallpaper/322/962/354/muscle-rod-pose-training-athlete-hd-wallpaper-preview.jpg",
      category:"Strength",
      duration:"60 min",
      instructor:"karan Sir",
      time:"Tue, Thu - 6:00 PM",
    },
       {
      name:"Yoga FFlow",
      image:"https://tse2.mm.bing.net/th/id/OIP.xCU8yPfSS72hRWH6gavjOwHaE8?pid=Api&P=0&h=180",
      category:"Flexibility",
      duration:"60 min",
      instructor:"Jagdish Sir",
      time:"Mon, Wed, Fri - 6:00 PM",
    },
       {
      name:"Spin Class ",
      category:"Cardio",
      image:"https://www.teahub.io/photos/full/276-2763842_cardio-workout-full-hd-gym-workout-hd.jpg",
      duration:"45 min",
      instructor:"karan Sir",
      time:"Tue, Thu, Sat - 8:00 AM",
    },
       {
      name:"Medition",
      image:"https://tse1.mm.bing.net/th/id/OIP.psdzeGpeg0CHqmqkSDKqAAHaEK?pid=Api&P=0&h=180",
      category:"Mind & Body",
      duration:"30 min",
      instructor:"Jagdish Sir",
      time:"Mon, Wed, Fri - 7:00 AM",
    },
      {
      name:"CrossFit",
      category:"Strength",
     image:"https://wallpaperbat.com/img/872392-exercise-wallpaper.jpg",
      duration:"60 min",
      instructor:"karan Sir",
      time:"Mon, Thu,Sat - 7:00 AM",
    },
    {
      name:"Pilates",
      image:"https://thumbs.dreamstime.com/b/fitness-gymnastics-flexibility-black-woman-training-gym-olympics-competition-exercise-workout-balance-270612988.jpg",
      category:"Flexibility ",
      duration:"45 min",
      instructor:"Omkar Sir",
      time:"Tue, Thu - 10:00 AM",
    },
    {
      name:"Zumba",
      image:"https://wallpaperaccess.com/full/7025947.jpg",
      category:"Cardio",
      duration:"60 min",
      instructor:"omkar Sir",
      time:"Mon, Thu ,Fri - 6:30 AM",
    },
    
  ]

  const filteredClasses = activeCategory === "All" ? classList : classList.filter((cls)=> cls.category === activeCategory);

  return (
    <div>
      <div className="bg-gradient-to-b from-black via-gray-800 to-black py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* --- heading section --- */}
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold bg-gradient-to-r from-blue-300 via-amber-600 to-indigo-300 text-transparent bg-clip-text">
              Our Classes
            </h2>

            <p className=" mt-4 ml-10 mr-10 text-gray-300 items-center justify-center text-sm sm:text-base lg:text-lg font-light lg:pl-7 ">
              Discover our diverse range of fitness classes designed to help you
              achieve your goals. From high-intensity workouts to flexibility
              and strength training, we have something for every fitness level
              and preference. From high-intesity workouts to mindful
              movements,we offer a wide range of classes for all fitness levels.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {/* ---I will use Logic--- */}
            {classCategories.map((category, index) => {
              return (
                <button
              className={`px-6 py-2 rounded-full transition duration-300 ${activeCategory === category ? "bg-red-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`} onClick={()=> setActiveCategory(category)}
            >
              {category}
            </button>
              )
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* ---I will use Logic--- */}
            {filteredClasses.map((cls, index) => {
              return (
                <div className="bg-gray-50 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition duration-300">
              <div className="h-56 overflow-hidden">
                <img
                  src={cls.image}
                  alt={cls.name}
                  className="w-full h-full object-cover transition duration-500 hover:scale-110"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-12">
                  <span className="text-sm font-medium text-red-600 bg-red-100 px-3 py-1 rounded-full">
                    {cls.category}
                  </span>
                  <span className="text-sm text-gray-600">{cls.duration}</span>
                </div>
                <h3 className="text-xll font-semibold mb-12 text-gray-800">
                  {cls.name}
                </h3>
                <p className=" text-gray-600 mb-4">Instructor</p>
                <div className="flex items-center text-gray-500 text-sm">
                  {cls.time}
                </div>
              </div>
            </div>
              )
            })}
          </div>

          <div className="text-center mt-12">
            <a href="#" className="inline-block border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white px-6 py-3 rounded-md font-medium transition duration-300">
              View Full Schedule
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClassesHome;
