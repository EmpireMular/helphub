"use client"
import Image from "next/image";
import React from "react"

const Vision = () => {
    return (
        <div className='pt-18 pb-18 bg-[#ebcdd2]'>
            <div className="w-[80%] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                {/* Image content */}
                <div data-aos='zoom-in' data-aos-anchor-placement='top-center'>
                    <Image src='/images/story1.jpg' alt='about' className="rounded-lg" width={500} height={500} />
                </div>
                {/* Text content */}
                <div>
                    <h2 className='text-2xl md:text-3xl lg:text-5xl mt-3 font-bold  text-rose-700 dark:text-pink-500 uppercase'>
                        Our vision
                    </h2>
                    <p className='mt-3 text-gray-700 dark:text-gray-300'>
                        EXTEDO strives to combine industry-leading innovation with compliance and quality with usability. 
                        Through our next-generation products and innovations, we enable life science companies to focus on 
                        what’s important - delivering high quality medicinal products such as vaccines that improve lives for 
                        millions of people worldwide.
                    </p>

                    <p className='mt-3 text-gray-700 dark:text-gray-300'>
                        It is our mission to help life sciences organizations ensure compliance with industry standards and 
                        regulatory requirements. Our Effortless Compliance™ solutions enable agencies, Clinical Research Organizations, 
                        and life sciences organizations worldwide to bring new products to market faster and safer.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Vision;