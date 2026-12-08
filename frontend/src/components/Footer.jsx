import React from "react";

import customer from "../assets/home/customer.png";
import delivery from "../assets/home/icon-delivery.png";
import secure from "../assets/home/icon-secure.png";
import { FaTelegram, FaTelegramPlane } from "react-icons/fa";
import { Link } from "react-router-dom";
const Footer = () => {
  return (
    <div>
      <div className="w-11/12 max-w-6xl 2xl:w-[75%] mx-auto py-20 border-t border-gray-300">
        <div className="flex justify-evenly items-center max-md:flex-wrap gap-4">
          <div className="flex flex-col max-md:text-base justify-center items-center">
            <div className="bg-gray-300 p-4 rounded-full">
              <div className="bg-black p-4 rounded-full">
                <img src={delivery} alt="image" />
              </div>
            </div>
            <h5 className="font-semibold uppercase mt-6 mb-3">
              Free And Fast Delivery
            </h5>
            <p>Free delivery for all orders at $140</p>
          </div>
          <div className="flex flex-col max-md:text-base justify-center items-center">
            <div className="bg-gray-300 p-4 rounded-full">
              <div className="bg-black p-4 rounded-full">
                <img src={customer} alt="image" />
              </div>
            </div>
            <h5 className="font-semibold uppercase mt-6 mb-3">
              24/7 CUSTOMER SERVICE
            </h5>
            <p>Friendly 24/7 customer support</p>
          </div>
          <div className="flex flex-col max-md:text-base justify-center items-center">
            <div className="bg-gray-300 p-4 rounded-full">
              <div className="bg-black p-4 rounded-full">
                <img src={secure} alt="image" />
              </div>
            </div>
            <h5 className="font-semibold uppercase mt-6 mb-3">
              MONEY BACK GUARANTEE
            </h5>
            <p>We reurn money within 30 days</p>
          </div>
        </div>
      </div>
      <footer className="bg-black py-10 text-white">
        <div className="w-11/12 max-w-6xl 2xl:w-[75%] mx-auto">
          <div className="grid gap-4 grid-cols-1 min-[460px]:grid-cols-2 md:grid-cols-5 max-[460px]:text-center">
            <div className="">
              <p className="my-4 font-semibold text-xl md:text-2xl">
                Exclusive
              </p>
              <p className="my-2  text-[#FAFAFA] text-base md:text-lg font-semibold">
                Subscribe
              </p>
              <p className="my-2">Get 10% off your first order</p>
              <div className="border border-gray-400 flex justify-center items-center px-3 py-3">
                <input
                  type="text"
                  placeholder="Enter Your Email"
                  className="focus:outline-none w-full"
                />
                <button className="cursor-pointer">
                  <FaTelegramPlane className="text-transparent stroke-[12px] stroke-white" />
                </button>
              </div>
            </div>
            <div className="">
              <p className="my-4 text-lg font-semibold">Support</p>
              <p className="my-2  text-[#FAFAFA] text-sm 2xl:text-base">
                111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.
              </p>
              <a
                href="/#"
                className="my-2 block text-[#FAFAFA] text-sm 2xl:text-base hover:text-[#db4444] transition-all ease-in-out duration-1000"
              >
                exclusive@gmail.com
              </a>
              <a
                href="/#"
                className="my-2 block text-[#FAFAFA] text-sm 2xl:text-base hover:text-[#db4444] transition-all ease-in-out duration-1000"
              >
                +88015-88888-9999
              </a>
            </div>
            <div className="">
              <p className="my-4 text-lg font-semibold">Account</p>
              <a
                href="/profile"
                className="text-[#FAFAFA] text-sm 2xl:text-base hover:text-[#db4444] transition-all ease-in-out duration-1000"
              >
                My Account
              </a>
              <p className="my-2 block text-[#FAFAFA] text-sm 2xl:text-base">
                <a
                  href="/signup"
                  className="hover:text-[#db4444] transition-all ease-in-out duration-1000"
                >
                  Login
                </a>
                /
                <a
                  href="/register"
                  className="hover:text-[#db4444] transition-all ease-in-out duration-1000"
                >
                  Register
                </a>
              </p>
              <a
                href="/#"
                className="hover:text-[#db4444] transition-all ease-in-out duration-1000 my-2 block text-[#FAFAFA] text-sm 2xl:text-base"
              >
                Cart
              </a>
              <a
                href="/#"
                className="hover:text-[#db4444] transition-all ease-in-out duration-1000 my-2 block text-[#FAFAFA] text-sm 2xl:text-base"
              >
                Wishlist
              </a>
              <a
                href="/#"
                className="hover:text-[#db4444] transition-all ease-in-out duration-1000 my-2 block text-[#FAFAFA] text-sm 2xl:text-base"
              >
                Shop
              </a>
            </div>
            <div className="">
              <p className="my-4 text-lg font-semibold">Quick Link</p>
              <a
                href="#"
                className="my-2 block text-[#FAFAFA] text-sm 2xl:text-base hover:text-[#db4444] transition-all ease-in-out duration-1000"
              >
                Privacy Policy
              </a>
              <a
                href="/#"
                className="hover:text-[#db4444] transition-all ease-in-out duration-1000 my-2 block text-[#FAFAFA] text-sm 2xl:text-base"
              >
                Terms & Policy
              </a>
              <a
                href="/#"
                className="hover:text-[#db4444] transition-all ease-in-out duration-1000 my-2 block text-[#FAFAFA] text-sm 2xl:text-base"
              >
                FAQ
              </a>
              <a
                href="/#"
                className="hover:text-[#db4444] transition-all ease-in-out duration-1000 my-2 block text-[#FAFAFA] text-sm 2xl:text-base"
              >
                Contact
              </a>
            </div>
            <div className="">
              <p className="my-4 text-lg font-semibold">Download App</p>
              <p className="text-[#FAFAFA] text-sm 2xl:text-base">
                Save $3 with App New User Only
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
