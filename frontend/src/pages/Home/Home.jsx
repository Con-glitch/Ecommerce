import React, { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Header from "../../components/Header";
import PromoSlider from "./components/PromoSlider";
import Categories from "./Categories";
import FlashSales from "./components/FlashSales";
import BrowseCategory from "./components/BrowseCategory";
import ThisMonth from "./components/ThisMonth";
import Ad from "./components/Ad";
import Products from "./components/Products";
import NewArrival from "./components/NewArrival";
import Footer from "../../components/Footer";
import { useNavigate } from "react-router-dom";

const Home = () => {
  return (
    <>
      <Header />
      <main className="pt-12">
        <div className="grid grid-cols-4 items-center gap-3 w-11/12 max-w-6xl 2xl:w-[75%] mx-auto">
          <div className="col-span-1">
            <Categories />
          </div>
          <div className="col-span-3 border-l border-gray-400">
            <div className=" mt-14 ps-4">
              <PromoSlider />
            </div>
          </div>
        </div>
        <div className="my-20">
          <FlashSales />
        </div>
        <div className="">
          <BrowseCategory />
        </div>
        <div>
          <ThisMonth />
        </div>
        <div>
          <Ad />
        </div>
        <div>
          <Products />
        </div>
        <div>
          <NewArrival />
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Home;
