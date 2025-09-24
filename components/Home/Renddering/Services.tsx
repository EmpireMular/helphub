import React from 'react';
import ServiceCard from './ServiceCard';

const Services = () => {
  return (
    <div className='pt-16 pb-16'>
        <div className="w-[80%] mx-auto">
            {/* Section Heading */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
               <div>
                    <h1 className='text-lg sm:text-xl md:text-2xl font-bold text-rose-700 dark:text-red-900 uppercase'>
                        What we provide
                    </h1>
                    <h1 className='text-xl sm:text-3xl md:text-4xl mt-1 font-bold'>
                        Provide High Quality Software Service for All Industry
                    </h1>
               </div>
               <div className="lg:ml-auto">
                    <a href="#_" className='w-full py-4 text-base sm:text-lg md:text-xl text-center text-white
                    transition-colors font-semibold duration-300 bg-rose-800 rounded-full uppercase hover:bg-rose-900
                    ease px-9 md:w-auto'>
                        All Services
                    </a>
               </div>
            </div>
            {/* Service Card */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-center mt-16">
                <div data-aos='fade-right' data-aos-anchor-placement='top-center'>
                    <ServiceCard image='/images/service1.png' title='Custom Software Development' />
                </div>
                <div data-aos='fade-right' data-aos-anchor-placement='top-center' data-aos-delay='100'>
                    <ServiceCard image='/images/service2.png' title='Website Design and Development' />
                </div>
                <div data-aos='fade-right' data-aos-anchor-placement='top-center' data-aos-delay='200'>
                    <ServiceCard image='/images/service3.png' title='Cloud Computing & Hosting Service' />
                </div>
                <div data-aos='fade-right' data-aos-anchor-placement='top-center' data-aos-delay='300'>
                    <ServiceCard image='/images/service4.png' title='Ai & Machine Learning Integration' />
                </div>
                <div data-aos='fade-right' data-aos-anchor-placement='top-center' data-aos-delay='400'>
                    <ServiceCard image='/images/service7.png' title='Android & IOS App Development' />
                </div>
                <div data-aos='fade-right' data-aos-anchor-placement='top-center' data-aos-delay='500'>
                    <ServiceCard image='/images/service5.png' title='3D Graphics & UI/UX' />
                </div>
            </div>
        </div>
    </div>
  );
};

export default Services;