import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";
import { FaArrowRight } from "react-icons/fa";

import iphone14 from "../../../assets/home/iphone14.png";
import applelogo from "../../../assets/home/apple-logo.png";

const PromoSlider = () => {
  return (
    <Swiper
      pagination={{ clickable: true }}
      modules={[Pagination]}
      className="w-full"
    >
      {/* Slide 1 */}
      <SwiperSlide>
        <div className="relative w-full h-[300px] md:h-[400px] bg-black flex items-center justify-center">
          {/* Content */}
          <div className="absolute left-10 text-white max-w-md">
            <div className="flex justify-start items-center gap-2 my-6">
              <img src={applelogo} alt="Apple" className="w-8 mb-2" />
              <p className="text-sm md:text-base">iPhone 14 Series</p>
            </div>
            <h2 className="text-2xl md:text-5xl my-8 font-bold">
              Up to 10% off Voucher
            </h2>
            <a
              href="#"
              className="mt-4 inline-flex items-center gap-2 text-lg font-medium text-white border-b-2 border-white"
            >
              Shop Now <FaArrowRight size={20} />
            </a>
          </div>

          {/* Image */}
          <img
            src={iphone14}
            alt="iPhone 14"
            className="absolute right-10 max-h-full object-contain"
          />
        </div>
      </SwiperSlide>

      {/* Add more slides if needed */}
    </Swiper>
  );
};

export default PromoSlider;
