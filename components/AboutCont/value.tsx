import Image from "next/image";
import React from "react";

const Value = () => {
    return (
        <div className="pt-16 pb-16">
            <p className='text-xl sm:text-xl md:text-3xl text-center mx-auto font-bold text-rose-700 dark:text-pink-500 uppercase'>
                Our core values
            </p> 
            <div className="w-[60%] grid grid-cols-2 mx-auto md:grid-cols-2 lg:grid-cols-3 gap-10 mt-10 items-center">
                <div>
                    <Image src='/images/cv1.png' alt="" width={170} height={170} />
                </div>
                <div>
                    <Image src='/images/cv2.png' alt="" width={170} height={170} />
                </div>
                <div>
                    <Image src='/images/cv3.png' alt="" width={170} height={170} />
                </div>
                <div>
                    <Image src='/images/cv4.png' alt="" width={170} height={170} />
                </div>
                <div>
                    <Image src='/images/cv5.png' alt="" width={170} height={170} />
                </div>
                <div>
                    <Image src='/images/cv6.png' alt="" width={170} height={170} />
                </div>
            </div>
        </div>
    );
};

export default Value;






//  data-aos='fade-right' data-aos-anchor-placement='top-center