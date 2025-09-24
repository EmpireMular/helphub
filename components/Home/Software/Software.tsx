import React from 'react';
import SoftwareCard from './SoftwareCard';

const Software = () => {
  return (
    <div className='pt-16 pb-16'>
        <div className="text-center">
            {/* subheading */}
            <h1 className='uppercase text-lg sm:text-xl md:text-2xl font-bold text-rose-700 dark:text-pink-500'>
                Softwares
            </h1>
            {/* Heading */}
            <h1 className='text-xl sm:text-3xl md:text-4xl mt-1 font-bold '>
                Driving Change with Innvation <br /> Successful Software
            </h1>
        </div>
        {/* Cards */}
        <div className="w-[80%] mx-auto mt-16 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
            <div data-aos='fade-up' data-aos-anchor-placement='top-center'>
                <SoftwareCard icon='/images/cons.png' title='Best Marketing Software' />
            </div>
            <div data-aos='fade-up' data-aos-anchor-placement='top-center' data-aos-delay='100'>
                <SoftwareCard icon='/images/con2.png' title='Product Sales Software' />
            </div>
            <div data-aos='fade-up' data-aos-anchor-placement='top-center' data-aos-delay='200'>
                <SoftwareCard icon='/images/con3.png' title='Marketing AI Software' />
            </div>
        </div>
    </div>
  );
};

export default Software;