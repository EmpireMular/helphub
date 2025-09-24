import React from 'react';

const Nuber = () => {
    return(
        <div className="pt-16 pb-16 w-full">
            <div className="w-[80%] mx-auto mt-16 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-10">
               <div className='p-6 rounded-2xl mx-auto flex flex-col justify-center text-rose-950 border border-[#ebcdd2]'>
                    <div >
                        <h1 className="text-7xl mx-auto font-bold">100+</h1>
                    </div>
                    <div>
                        <p className="text-sm ml-2 mt-1">Employees</p>
                    </div>
               </div> 
               <div className='p-6 rounded-2xl mx-auto flex flex-col justify-center text-rose-950 border border-[#ebcdd2]'>
                    <div>
                        <h1 className="text-7xl mx-auto font-bold">20+</h1>
                    </div>
                    <div>
                        <p className="text-sm mx-auto mt-1">Nationalities</p>
                    </div>
               </div> 
               <div className='p-6 rounded-2xl mx-auto flex flex-col justify-center text-rose-950 border border-[#ebcdd2]'>
                    <div>
                        <h1 className="text-7xl mx-auto font-bold">1000+</h1>
                    </div>
                    <div>
                        <p className="text-sm mx-auto mt-1">Customers</p>
                    </div>             
               </div>
               <div className='p-6 rounded-2xl flex flex-col justify-center text-rose-950 border mx-auto border-[#ebcdd2]'>
                    <div>
                        <h1 className="text-7xl mx-auto font-bold">Offices</h1>
                    </div>
                    <div>
                        <p className="text-sm mx-auto mt-1">Germany, Croatia and USA</p>
                    </div>             
               </div> 
            </div>
            
        </div>

    );
};

export default Nuber;






// <div class="mt-16 grid sm:grid-cols-3 gap-6 text-center container">
//        <div class="p-6 rounded-2xl border border-secondaryColor"">
  //        <div class="text-3xl font-bold">25k+</div>
    //      <div class="text-sm mt-1">Burgers Served</div>
     //   </div>
     //   <div class="p-6 rounded-2xl border border-secondaryColor"">
     //     <div class="text-3xl font-bold">4.8★</div>
     //     <div class="text-sm mt-1">Average Rating</div>
     //   </div>
     //   <div class="p-6 rounded-2xl border border-secondaryColor"">
     //     <div class="text-3xl font-bold">15</div>
     //     <div class="text-sm mt-1">Signature Sauces</div>
     //   </div>
     // </div>