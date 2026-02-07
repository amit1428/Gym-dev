import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import ContactPage from "./pages/ContactPage/ContactPage";
import About from "./pages/About/About";
import Trainers from "./pages/Trainers/Trainers";
import Classes from "./pages/Classes/Classes";
import Pricing from "./pages/Pricing/Pricing";
import Testimonials from "./pages/Testimonials/Testimonials";
import Features from "./pages/Feature/Features";
import GallrayPage from "./pages/Gallary/GallrayPage";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/features" element={<Features/>} />
      <Route path="/about" element={<About />} />
      <Route path="/classes" element={<Classes/>}/>
      <Route path="/pricing" element={<Pricing/>}/>
      <Route path="/trainers" element={<Trainers/>}/>
      <Route path="/testimonials" element={<Testimonials/>}/>
      <Route path="/gallery" element={<GallrayPage/>}/>
      <Route path="/contact" element={<ContactPage />} />

    </Routes>
  );
};

export default App;
