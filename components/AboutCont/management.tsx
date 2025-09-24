import Image from 'next/image';
import React from 'react';

const Management = () => {
    return(
        <div className="pt-20 pb-20 bg-[#ebcdd2]">
            <p className='text-xl sm:text-xl md:text-3xl text-center mx-auto font-bold text-white uppercase'>
                Management team
            </p> 
            <div className="w-[80%] grid grid-cols-2 mx-auto md:grid-cols-2 lg:grid-cols-3 gap-15 mt-10 items-center">
                <div className='text-center'>
                    <Image src='/images/martin.webp' alt="" width={500} height={500}  className='rounded-full'/>
                    <h1 className='text-base sm:text-lg text-black md:text-xl font-bold mt-4'>Martin Schmid</h1>
                    <p className='text-sm text-black sm:text-base md:text-lg '>HelpHub CEO</p>
                </div>
                <div className='text-center'>
                    <Image src='/images/martin2.webp' alt="" className='rounded-full' width={500} height={500} />
                    <h1 className='text-base sm:text-lg text-black md:text-xl font-bold mt-4'>Françoise Brodkorb</h1>
                    <p className='text-sm text-black sm:text-base md:text-lg'>HelpHub Senior manager</p>
                </div>
                <div className='text-center'>
                    <Image src='/images/martin3.webp' alt="" width={500} className='rounded-full' height={500} />
                    <h1 className='text-base sm:text-lg text-black md:text-xl font-bold  mt-4'>Schei Dattner</h1>
                    <p className='text-sm text-black sm:text-base md:text-lg'>Vs Management manager</p>
                </div>
                <div className='text-center'>
                    <Image src='/images/martin4.webp' alt="" width={500} className='rounded-full' height={500} />
                    <h1 className='text-base sm:text-lg text-black md:text-xl font-bold  mt-4'>Birgit Doblhofer</h1>
                    <p className='text-sm text-black sm:text-base md:text-lg'>Social Media Expert</p>
                </div>
                <div className='text-center'>
                    <Image src='/images/martin5.webp' alt="" width={500} className='rounded-full' height={500} />
                    <h1 className='text-base sm:text-lg text-black md:text-xl font-bold mt-4'>Ina Glaser</h1>
                    <p className='text-sm text-black sm:text-base md:text-lg'>Head Marketer</p>
                </div>
                <div className='text-center'>
                    <Image src='/images/martin6.webp' alt="" width={500} className='rounded-full' height={500} />
                    <h1 className='text-base sm:text-lg text-black md:text-xl font-bold mt-4'>Stavros Kardahakis </h1>
                    <p className='text-sm text-black sm:text-base md:text-lg'>Solution Developer</p>
                </div>
                <div className='text-center'>
                    <Image src='/images/martin7.webp' alt="" width={500} className='rounded-full' height={500} />
                    <h1 className='text-base sm:text-lg text-black md:text-xl font-bold mt-4'>Gerhard Neurauter</h1>
                    <p className='text-sm text-black sm:text-base md:text-lg'>Solutions Expert</p>
                </div>
                <div className='text-center'>
                    <Image src='/images/martin8.webp' alt="" width={500} className='rounded-full' height={500} />
                    <h1 className='text-base sm:text-lg text-black md:text-xl font-bold mt-4'>Hans-Ulrich Seufert</h1>
                    <p className='text-sm text-black sm:text-base md:text-lg'>Development Director</p>
                </div>
                <div className='text-center'>
                    <Image src='/images/martin9.webp' alt="" width={500} className='rounded-full' height={500} />
                    <h1 className='text-base sm:text-lg text-black md:text-xl font-bold  mt-4'>Martina Steckenleiter</h1>
                    <p className='text-sm text-black sm:text-base md:text-lg'>Financial sectry</p>
                </div>
            </div>
        </div>
    )
}

export default Management;






//  Françoise Brodkorb 

//  VP Human Resources

