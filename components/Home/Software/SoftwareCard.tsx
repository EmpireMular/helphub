import Image from 'next/image';
import React from 'react';


type Props = {
    icon:string;
    title:string;
}

const SoftwareCard = ({icon,title}:Props) => {
  return (
    <div className='bg-[#ebcdd2] dark:bg-[#bb717e] p-6 rounded-lg'>
        <Image src={icon} alt='icon' width={50} height={50} />
        <h1 className='text-xl mt-6 font-bold'>{title}</h1>
        <p className='text-gray-800 dark:text-gray-300 mt-3 font-medium'>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Optio 
          quasi saepe exercitationem, nesciunt. 
        </p>
        <button className='px-6 py-1.5 rounded-full bg-rose-800 mt-4 font-bold hover:bg-rose-950 transition-all
        duration-200 cursor-pointer text-white'>
          Learn More
        </button>
    </div>
  );
};

export default SoftwareCard;