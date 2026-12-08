import React, { useRef } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

import { browseCategory } from "../../../data";
import { Link } from "react-router-dom";
const BrowseCategory = () => {
  const catRef = useRef(null);
  const handleSlider = (direction) => {
    const scrollAmount = catRef.current.clientWidth;

    catRef.current.scrollBy({
      left: direction * scrollAmount,
      behavior: "smooth",
    });
  };
  return (
    <div>
      <div className="w-11/12 max-w-6xl 2xl:w-[75%] mx-auto py-20 border-t border-gray-300">
        <div className="flex items-center gap-4">
          <div className="h-10 w-6 bg-[#DB4444] rounded"></div>
          <h3 className="text-[#DB4444] font-bold">Categories</h3>
        </div>
        <div className="my-12">
          <div className="grid grid-cols-2 justify-between items-center ">
            <h3 className="font-semibold text-2xl md:text-4xl">
              Browse By Category
            </h3>
            <div className="flex justify-end gap-2 items-center ">
              <div
                onClick={() => handleSlider(-1)} // Scroll left
                className="slider-btn bg-gray-300 p-4 rounded-full cursor-pointer"
              >
                <FaArrowLeft />
              </div>
              <div
                onClick={() => handleSlider(1)} // Scroll right
                className="slider-btn bg-gray-300 p-4 rounded-full cursor-pointer"
              >
                <FaArrowRight />
              </div>
            </div>
          </div>
        </div>
        <div
          className="mt-12 flex items-center justify-between gap-2 cat_slide"
          ref={catRef}
          style={{ overflowX: "auto", scrollBehavior: "smooth" }}
        >
          {browseCategory.map((item, index) => {
            return (
              <Link
                key={index}
                className=" flex flex-col justify-center items-center border border-gray-300 h-32 w-1/6 min-w-[135px] max-w-[200px] hover:bg-[#DB4444] hover:text-white hover:scale-105 transition-all duration-100 hover:shadow-2xl shadow-gray-500 rounded-xl "
                to={`/products/category/${item.category}`}
              >
                {item.icon}
                <p className="capitalize">{item.category}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default BrowseCategory;
