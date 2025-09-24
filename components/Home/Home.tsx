'use client';
import React, { useEffect } from 'react';
import AOS from "aos";
import 'aos/dist/aos.css';
import Hero from './Hero/Hero';
import Services from './Renddering/Services';
import About from './More/About';
import WhyChoose from './WhyChoose/WhyChoose';
import Software from './Software/Software';
import Project from './Project/Project';
import Frame from './Frame/Frame';
import Blog from './Blog/Blog';



const Home = () => {

  useEffect(() => {
    const iniAOS = async() => {
      await import('aos');
      AOS.init({
        duration:1000,
        easing:'ease',
        anchorPlacement:'top-bottom',
      });
    };

    iniAOS();
  },[])


  return (
    <div className='overflow-hidden'>
      <Hero /> 
      <Services />
      <About /> 
      <WhyChoose />  
      <Software />
      <Project />
      <Frame />
      <Blog />
    </div>
  );
};

export default Home;


