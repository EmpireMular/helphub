import React from 'react'

const Company = () => {
    return (
        <div className='pt-16 pb-16 w-[80%] mx-auto'>
            {/* subheading */}
            <h1 className='uppercase text-lg sm:text-xl md:text-2xl font-bold text-rose-700 dark:text-pink-500'>
                HelpHub Company Information
            </h1>
            {/* Heading */}
            <p className='text-base md:text-lg font-medium dark:text-white text-gray-800'>
                HelpHub software solution makes an effortless process. We provide solutions and expert knowledge that helps life, organizations worldwide 
                to reduce the time and effort required to create and submit regulatory applications for products and maintain them throughout their lifecycle.
                Our comprehensive software solutions, HelpHub, addresses every step of software product development. Use the applications individually or gain 
                additional value by using our solutions together based on your requirements.
            </p>
        </div>
    )
}

export default Company;