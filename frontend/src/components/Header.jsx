import React, { useState, useContext } from "react";
import { AuthContext } from "../AuthContext";

import { HiMenuAlt3, HiX } from "react-icons/hi";
import { NavLink, Link } from "react-router-dom";

import Sidebar from "./Sidebar";
import { FaHeart, FaSearch, FaShoppingCart, FaUser } from "react-icons/fa";

const Header = () => {
  const [toggleSidebar, setToggleSidebar] = useState(false);
  const { user } = useContext(AuthContext);
  // console.log(user)
  function handleSidebar() {
    setToggleSidebar(!toggleSidebar);
  }
  const isActiveStyle = "border-b-2 border-gray-400 mx-3 text-gray-700";
  const isNotActiveStyle = "mx-2 py-1 hover:font-semibold hover:scale-1.1";
  return (
    <header className="py-4 fixed w-full z-20 bg-white border-b border-gray-400 shadow-lg shadow-gray-400">
      <div className="w-11/12  2xl:w-[75%] max-w-6xl mx-auto hidden md:flex justify-between items-center ">
        <div>
          <Link to="/" className="font-bold text-xl">
            Exclusive
          </Link>
        </div>
        <ul className="flex justify-between items-center">
          <li className="mr-4">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? isActiveStyle : isNotActiveStyle
              }
            >
              Home
            </NavLink>
          </li>
          <li className="mr-4">
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive ? isActiveStyle : isNotActiveStyle
              }
            >
              Contact
            </NavLink>
          </li>
          <li className="mr-4">
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? isActiveStyle : isNotActiveStyle
              }
            >
              About
            </NavLink>
          </li>
          <li className="mr-4">
            <NavLink
              to="/products"
              className={({ isActive }) =>
                isActive ? isActiveStyle : isNotActiveStyle
              }
            >
              Products
            </NavLink>
          </li>
          <li className="mr-4">
            <NavLink
              to="/signup"
              className={({ isActive }) =>
                isActive ? isActiveStyle : isNotActiveStyle
              }
            >
              Sign up
            </NavLink>
          </li>
        </ul>
        <div></div>
        <div className="bg-gray-200 rounded flex justify-center items-center px-3 py-3">
          <input
            type="text"
            placeholder="What are you looking for?"
            className="focus:outline-none w-full"
          />
          <button className="cursor-pointer">
            <FaSearch className="text-black stroke-[12px] stroke-black" />
          </button>
        </div>
        <div className="flex justify-between items-center gap-3">
          <Link
            to="/"
            className="bg-gray-100 p-3 rounded-full hover:bg-gray-50 transition-colors duration-150 ease-in-out"
          >
            <FaHeart className="text-transparent stroke-[20px] stroke-black" />
          </Link>
          <Link
            to="/cart"
            className="bg-gray-100 p-3 rounded-full hover:bg-gray-50 transition-colors duration-150 ease-in-out"
          >
            <FaShoppingCart className="text-transparent stroke-[20px] stroke-black" />
          </Link>
          <Link
            to={`/profile/${user?._id}`}
            className="bg-gray-100 w-12 h-12 relative rounded-full overflow-hidden"
          >
            {user?.profilePic ? (
              <img src={user?.profilePic} alt="profile-pic" />
            ) : (
              <FaUser className="text-transparent stroke-[20px] stroke-black" />
            )}
          </Link>
        </div>
      </div>
      <div className="w-11/12 max-w-6xl 2xl:w-5/6 mx-auto flex md:hidden justify-between items-center">
        <div className="flex gap-4 items-center font-bold text-black text-xl">
          Exclusive
        </div>
        <div className="cursor-pointer" onClick={handleSidebar}>
          <HiMenuAlt3 size={35} />
        </div>
        {toggleSidebar && (
          <div className="fixed top-[0px] right-0 w-4/5  h-screen overflow-y-auto shadow-lg z-10 animate-slide-left hide-scrollbar bg-white border-l border-gray-400 shadow-gray-500">
            <div className="w-full flex justify-end items-start p-4">
              <HiX
                fontSize={35}
                className="cursor-pointer"
                onClick={handleSidebar}
              />
            </div>
            <Sidebar closeToggle={setToggleSidebar} />
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
