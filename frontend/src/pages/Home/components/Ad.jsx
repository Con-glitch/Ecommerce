import React from "react";

import jbl from '../../../assets/home/jbl.png' 

const Ad = () => {
  return (
    <div className="w-11/12 max-w-6xl 2xl:w-[75%] mx-auto py-30">
      <div className="bg-black px-10 py-12">
        <h4 className="text-[#00FF66] font-semibold md:text-lg max-md:mb-14">Categories</h4>
        <div className="flex justify-between items-center flex-col md:flex-row">
          <div className="flex flex-col justify-between gap-4 text-white order-2 md:order-1">
            <h2 className="text-3xl md:text-5xl my-4 font-semibold">Enhance Your Music Experience</h2>
            <div className="flex justify-start items-center gap-2 text-black my-4">
              <div className="bg-white w-16 sm:w-24 md:w-20 h-16 sm:h-24 md:h-20 flex flex-col justify-center items-center rounded-full">
                <p className="font-semibold text-base sm:text-xl">5</p>
                <p>Days</p>
              </div>
              <div className="bg-white w-16 sm:w-24 md:w-20 h-16 sm:h-24 md:h-20 flex flex-col justify-center items-center rounded-full">
                <p className="font-semibold text-base sm:text-xl">23</p>
                <p>Hours</p>
              </div>
              <div className="bg-white w-16 sm:w-24 md:w-20 h-16 sm:h-24 md:h-20 flex flex-col justify-center items-center rounded-full">
                <p className="font-semibold text-base sm:text-xl">59</p>
                <p>Minutes</p>
              </div>
              <div className="bg-white w-16 sm:w-24 md:w-20 h-16 sm:h-24 md:h-20 flex flex-col justify-center items-center rounded-full">
                <p className="font-semibold text-base sm:text-xl">59</p>
                <p>Seconds</p>
              </div>
            </div>
            <button className="bg-[#00FF66] text-white md:w-1/3 h-14 rounded-lg">
                Buy Now
            </button>
          </div>
          <div className=" shadow_div order-1 md:order-2">
            <img src={jbl} alt=""/>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Ad;
