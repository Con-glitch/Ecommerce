import React, { useState } from "react";

import { IoMdHeart } from "react-icons/io";
import { FaEye } from "react-icons/fa";
import { Rating } from "@mui/material";
const Card = ({ discount, img, name, slashedPrice, initialPrice, rating }) => {
  const [hover, setHover] = useState(false);
  const handleMouseEnter = () => {
    setHover(true);
  };
  const handleMouseLeave = () => {
    setHover(false);
  };
  const stars = (rating / 100) * 5;
  return (
    <div className="w-[300px]">
      <div
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="flex items-center justify-center w-full h-[15rem] bg-gray-300 relative rounded"
      >
        {discount && (
          <p className="text-white bg-[#DB4444] font-semibold p-2 absolute top-2 left-2 rounded">
            {discount}%
          </p>
        )}
        <div className=" ">
          <img src={img} alt="pad" className="w-[80%] mix-blend-multiply contrast-125" />
        </div>
        <div className="absolute top-2 right-2 z-10">
          <div className="bg-white p-2 rounded-full">
            <IoMdHeart className="text-transparent  stroke-[12px] stroke-black " />
          </div>
          <div className="bg-white p-2 rounded-full mt-2">
            <FaEye className="text-transparent  stroke-[12px] stroke-black" />
          </div>
        </div>
        <div
          className="bg-[#58585815] absolute top-0 left-0 w-full h-full flex flex-col justify-end"
          style={hover ? { display: "flex" } : { display: "none" }}
        >
          <button className="text-white bg-black w-full py-2">
            Add To Cart
          </button>
        </div>
      </div>
      <div>
        <p className="font-bold my-3">{name}</p>
        <div className="font-bold my-3">
          {slashedPrice && (
            <span className="text-[#DB4444]">${slashedPrice}</span>
          )}
          <span className="line-through text-gray-400 ms-2">
            ${initialPrice}
          </span>
        </div>
        <div className="flex justify-start items-center my-3">
          <Rating
            name="percentage-rating"
            value={stars}
            precision={0.1} // Allows more precise selection
            readOnly // Prevents user changes (remove if you want it interactive)
          />
          <p>{`{${rating}}`}</p>
        </div>
      </div>
    </div>
  );
};

export default Card;
  