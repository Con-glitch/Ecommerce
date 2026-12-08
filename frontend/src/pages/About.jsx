import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

import fems from "./../assets/about/fems.png";
import {
  FaDollarSign,
  FaMoneyBillWave,
  FaShoppingBag,
  FaStore,
} from "react-icons/fa";

const About = () => {
  // State to track hover for each item
  const [hoveredItem, setHoveredItem] = useState(null);

  const handleMouseEnter = (id) => {
    setHoveredItem(id);
  };

  const handleMouseLeave = () => {
    setHoveredItem(null);
  };

  const isActive = "bg-white p-2 rounded-full";
  const isNotActive = "bg-[#929292] p-2 rounded-full";
  const isActive1 =
    "bg-white border w-16 h-16 flex justify-center items-center rounded-full text-black";
  const isNotActive1 =
    "bg-black w-16 h-16 flex justify-center items-center rounded-full text-white";

  const data = [
    { id: 1, icon: <FaStore size={30} />, value: "10.4K", text: "Sellers active on our site" },
    { id: 2, icon: <FaDollarSign size={30} />, value: "33K", text: "Monthly Product Sale" },
    { id: 3, icon: <FaShoppingBag size={30} />, value: "44.5K", text: "Customers active on our site" },
    { id: 4, icon: <FaMoneyBillWave size={30} />, value: "25K", text: "Annual gross sale on our site" },
  ];

  return (
    <div>
      <Header />
      <main className="pt-12">
        <div className="my-10 md:my-14 w-11/12 max-w-6xl 2xl:w-[75%] mx-auto">
          <Link to="/" className="text-gray-400">Home</Link> /
          <p className="inline-block"> About</p>
        </div>
        <div className="my-10 md:my-14 w-full md:w-[96%] 2xl:w-[87%] ms-auto">
          <div className="flex justify-between items-center flex-col md:flex-row gap-5">
            <div className="order-2 md:order-1 w-full md:w-1/2 max-md:w-[90%] mx-auto md:self-start">
              <h2 className="text-2xl md:text-5xl font-semibold mb-4 md:mb-8">
                Our Story
              </h2>
              <p>
                Launched in 2015, Exclusive is South Asia’s premier online shopping marketplace with an active presence in Bangladesh.
                Supported by a wide range of tailored marketing, data, and service solutions, Exclusive has 10,500 sellers and 300 brands 
                and serves 3 million customers across the region.
              </p>
              <p className="mt-4">
                Exclusive has more than 1 Million products to offer, growing at a very fast rate. Exclusive offers a diverse assortment 
                in categories ranging from consumer goods to electronics.
              </p>
            </div>
            <div className="w-full md:w-1/2 order-1 md:order-2 bg-[#EB7EA8]">
              <img src={fems} alt="backdrop" />
            </div>
          </div>
        </div>
        <div className="w-11/12 max-w-6xl 2xl:w-[75%] mx-auto py-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {data.map((item) => (
              <div
                key={item.id}
                onMouseEnter={() => handleMouseEnter(item.id)}
                onMouseLeave={handleMouseLeave}
                className="flex flex-col justify-center items-center gap-4 p-6 border border-gray-200 hover:bg-[#db4444] hover:scale-[1.05] rounded transition-all duration-100 hover:text-white"
              >
                <div className="w-20 h-20">
                  <div className={hoveredItem === item.id ? isActive : isNotActive}>
                    <div className={hoveredItem === item.id ? isActive1 : isNotActive1}>
                      {item.icon}
                    </div>
                  </div>
                </div>
                <h4 className="text-xl font-bold">{item.value}</h4>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default About;
