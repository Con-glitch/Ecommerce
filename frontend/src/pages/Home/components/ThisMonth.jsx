import React from "react";
import { useNavigate } from "react-router-dom";
import Card from "../Card";
import { thisMonth } from "../../../data";

const ThisMonth = () => {
  const navigate = useNavigate();
  return (
    <div>
      <div className="w-11/12 max-w-6xl 2xl:w-[75%] mx-auto py-20 border-t border-gray-300">
        <div className="flex items-center gap-4">
          <div className="h-10 w-6 bg-[#DB4444] rounded"></div>
          <h3 className="text-[#DB4444] font-bold">This Month</h3>
        </div>
        <div className="my-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 justify-between items-center ">
            <h3 className="font-semibold text-2xl md:text-4xl">
              Best Selling Products
            </h3>
            <div className="flex items-center mt-5 sm:mt-0 sm:justify-end">
              <button
                onClick={() => navigate("/products")}
                className="w-full sm:w-1/3 h-14 cursor-pointer md:h-14 sm:h-10 text-white min-w-[186px] font-bold bg-[#DB4444] rounded"
              >
                View All
              </button>
            </div>
          </div>
        </div>
        <div className="flex justify-between items-center gap-3 flex-wrap">
          {thisMonth.map((sale, index) => {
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
  );
};

export default ThisMonth;
