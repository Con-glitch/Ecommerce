import React from "react";

import ps5 from "../../../assets/home/ps-5.png";
import woman from "../../../assets/home/woman.png";
import perfume from "../../../assets/home/perfume.png";
import speaker from "../../../assets/home/speaker.png";

const NewArrival = () => {
  return (
    <div className="w-11/12 max-w-6xl 2xl:w-[75%] mx-auto py-20 border-t border-gray-300">
      <div className="flex items-center gap-4">
        <div className="h-10 w-6 bg-[#DB4444] rounded"></div>
        <h3 className="text-[#DB4444] font-bold">Featured</h3>
      </div>
      <div className="my-12">
        <h3 className="font-semibold text-2xl md:text-4xl">
          Explore Our Products
        </h3>
      </div>
      <div className="grid md:grid-cols-2 gap-3">
        <div className="bg-black relative pt-8 md:pt-16 rounded">
          <div className="flex justify-center items-center">
            <img src={ps5} alt="" />
          </div>
          <div className="absolute bottom-4 left-4 text-white">
            <div className="flex justify-between flex-col w-full md:w-1/2 items-start">
              <h3 className="text-lg md:text-2xl font-bold">PlayStation 5</h3>
              <p>Black and White version of the PS5 coming out on sale.</p>
              <button>Shop Now</button>
            </div>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-3">
          <div className="col-span-2 order-3 md:order-1 bg-black flex justify-end items-end relative rounded">
            <div className="flex justify-end items-baseline">
              <img src={woman} alt="" className="" />
            </div>
            <div className="absolute left-4 bottom-4 text-white w-full md:w-1/2">
              <h3 className="text-lg md:text-2xl font-bold">Women’s Collections</h3>
              <p>Featured woman collections that give you another vibe.</p>
              <button>Shop Now</button>
            </div>
          </div>
          <div className="bg-black order-1 md:order-2 flex justify-center items-center rounded relative">
            <img src={speaker} alt="" />
            <div className="absolute left-4 bottom-4 text-white">
              <h3 className="text-lg md:text-2xl font-bold">Speakers</h3>
              <p>Amazon wireless speakers</p>
              <button>Shop Now</button>
            </div>
          </div>
          <div className="bg-black order-2 md:order-3 flex justify-center items-center rounded relative">
            <img src={perfume} alt="" />
            <div className="absolute left-4 bottom-4 text-white">
              <h3 className="text-lg md:text-2xl font-bold">Perfume</h3>
              <p>GUCCI INTENSE OUD EDP</p>
              <button>Shop Now</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewArrival;
