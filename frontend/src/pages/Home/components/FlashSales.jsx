import React, { useRef } from "react";
import Card from "../Card";
import { flashSales } from "../../../data";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import Timer from "./Timer";
import { useNavigate } from "react-router-dom";

const FlashSales = () => {
  const navigate = useNavigate();
  const cardRef = useRef(null); // Reference for the scrollable container

  const handleSlider = (direction) => {
    // Get the current scroll position and the container width
    const scrollAmount = cardRef.current.clientWidth;
    // Scroll in the specified direction (left or right)
    cardRef.current.scrollBy({
      left: direction * scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <div className="mt-20">
      <div className="w-11/12 max-w-6xl 2xl:w-[75%] mx-auto">
        <div className="flex items-center gap-4">
          <div className="h-10 w-6 bg-[#DB4444] rounded"></div>
          <h3 className="text-[#DB4444] font-bold">Today's</h3>
        </div>
        <div className="my-12">
          <div className="grid md:grid-cols-4 justify-between items-center cont grid-cols-2">
            <h3 className="font-semibold text-2xl md:text-4xl">Flash Sales</h3>
            <div className="order-3 md:order-2 col-span-2 md:col-span-1">
              <Timer />
            </div>
            <div className="hidden md:block order-3"></div>
            <div className="flex justify-end gap-2 items-center order-2 md:order-4">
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
        <div className="flex justify-center items-center">
          <div className="cont ms-auto">
            <div className="card_cont">
              <div
                ref={cardRef} // Set the ref to the scrollable container
                className="card_slide"
                style={{ overflowX: "auto", scrollBehavior: "smooth" }}
              >
                {flashSales.map((sale, index) => {
                  return (
                    <Card
                      key={index}
                      discount={sale.discount}
                      img={sale.img}
                      name={sale.name}
                      initialPrice={sale.initialPrice}
                      slashedPrice={sale.slashedPrice()}
                      rating={sale.rating}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="w-11/12 max-w-6xl 2xl:w-[75%] mx-auto flex items-center justify-center">
        <button
          className="bg-[#DB4444] px-18 py-4 text-white font-bold max-[768px]:w-full rounded cursor-pointer"
          onClick={() => navigate("/products")}
        >
          View All Products
        </button>
      </div>
    </div>
  );
};

export default FlashSales;
