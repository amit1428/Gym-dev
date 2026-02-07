import React from 'react'
import Navbar from '../../components/Navbar/Navbar'
import Banner from '../../components/Banner/Banner';
import AboutHome from '../../components/AboutHome/AboutHome';
import TrainersHome from '../../components/TrainersHome/TrainersHome';
import FeatureHome from '../../components/FeatureHome/FeatureHome';
import ClassesHome from '../../components/ClassesHome/ClassesHome';
import PricingHome from '../../components/PricingHome/PricingHome';
import TestimonialsHome from '../../components/TestimonialsHome/TestimonialsHome';
import ContactHome from '../../components/ContactHome/ContactHome';
import Footer from '../../components/Footer/Footer';
import Gallary from '../../components/Gallary/Gallary'


const Home = () => {
  return (
    <>
        <Navbar/>
        <Banner/>
        <FeatureHome/>
        <AboutHome/>
        <ClassesHome/>
        <TrainersHome/>
        <Gallary/>
        <PricingHome/>
        <TestimonialsHome/>
        <ContactHome/>
        <Footer/>
      
    </>
  )
}

export default Home