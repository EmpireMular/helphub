import About from '@/components/AboutCont/about';
import Company from '@/components/AboutCont/company';
import Impact from '@/components/AboutCont/impact';
import Management from '@/components/AboutCont/management';
import Nuber from '@/components/AboutCont/nubersec';
import Top from '@/components/AboutCont/top';
import Value from '@/components/AboutCont/value';
import Vision from '@/components/AboutCont/vision';
import YearService from '@/components/AboutCont/yearservice';
import React from 'react';

const AboutPage = () => {
  return ( 
    <div className='overflow-hidden'>
      <Top />
      <About />
      <Company />
      <Nuber />
      <YearService />
      <Vision />
      <Value />
      <Impact />
      <Management />
    </div>
  );
};

export default AboutPage;
