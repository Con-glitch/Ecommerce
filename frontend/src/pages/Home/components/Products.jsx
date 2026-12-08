import React, { useRef } from "react";
import { products } from "../../../data";
import Card from "../Card";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Products = () => {
    const navigate = useNavigate()
  const cardRef = useRef();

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
    <div className="w-11/12 max-w-6xl 2xl:w-[75%] mx-auto py-20 border-t border-gray-300">
      <div className="flex items-center gap-4">
        <div className="h-10 w-6 bg-[#DB4444] rounded"></div>
        <h3 className="text-[#DB4444] font-bold">Our Products</h3>
      </div>
      <div className="my-12">
        <div className="grid justify-between items-center cont grid-cols-2">
          <h3 className="font-semibold text-2xl md:text-4xl">
            Explore Our Products
          </h3>
          <div className="flex justify-end gap-2 items-center">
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
              {products.map((sale, index) => {
                return (
                  <Card
                    key={index}
                    img={sale.img}
                    name={sale.name}
                    initialPrice={sale.initialPrice}
                    rating={sale.rating}
                  />
                );
              })}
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

export default Products;
