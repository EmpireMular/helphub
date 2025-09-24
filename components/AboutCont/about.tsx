'use client';
import React, { useEffect } from 'react';
import AOS from "aos";
import 'aos/dist/aos.css';
// import Image from 'next/image';





const About = () => {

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
    <section>
      <div className="relative bg-[url('/images/ambout.webp')] bg-cover bg-center h-screen w-full">
        <div className="absolute inset-0 bg-gradient-to-b from-rose-400/50 to-purple-200/50">
          <div className="w-[90%] md:w-[80%] mx-auto items-center pt-40 justify-center">
            {/* Text content */}
            <div data-aos='fade-up' className='items-center mx-auto xl:text-center'>
              {/* Heading */}
              <h1 className='text-3xl md:text-4xl lg:text-6xl mt-6 font-bold text-white leading-[2.5rem]
              md:leading-[4rem]'>
                About <span className='text-yellow-300'>HelpHub</span>
              </h1>
              {/* description */}
              <p className='text-sm sm:text-base font-medium md:text-xl text-gray-300'>
                <span className='text-yellow-300'>HelpHub</span> was founded with a simple vision: to help life sciences organizations ensure <br />
                Effortless Compliance with industry standards and regulatory requirements.
              </p>
              {/* Button */}
              <a href="#_" className='relative inline-flex mt-8  items-center justify-start px-6 py-3 overflow-hidden font-medium
              transition-all bg-white rounded hover:bg-white group'>
                <span className='w-48 h-48 rounded rotate-[-40deg] bg-purple-600 absolute bottom-0 left-0
                -translate-x-full ease-out duration-500 transition-all translate-y-full mb-9 ml-9
                group-hover:ml-0 group-hover:mb-32 group-hover:translate-x-0'></span>
                <span className='relative w-full text-left font-bold text-black transition-colors duration-300
                ease-in-out group-hover:text-white'>
                  Discover More
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;


