import React from "react";
import { Link, NavLink } from "react-router-dom";

const Sidebar = () => {
  const isActiveStyle = "text-xl font-bold py-4";
  const isNotActiveStyle = "text-lg font-semibold py-4 hover:scale-125";
  return (
    <div>
      <div className=" bg-white">
        <ul className="text-lg font-semibold flex flex-col justify-center items-center">
          <li className="p-5">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? isActiveStyle : isNotActiveStyle
              }
            >
              Home
            </NavLink>
          </li>
          <li className="p-5">
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive ? isActiveStyle : isNotActiveStyle
              }
            >
              Contact
            </NavLink>
          </li>
          <li className="p-5">
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? isActiveStyle : isNotActiveStyle
              }
            >
              About
            </NavLink>
          </li>
          <li className="p-5">
            <NavLink
              to="/products"
              className={({ isActive }) =>
                isActive ? isActiveStyle : isNotActiveStyle
              }
            >
              Products
            </NavLink>
          </li>
          <li className="p-5">
            <NavLink
              to="/signup"
              className={({ isActive }) =>
                isActive ? isActiveStyle : isNotActiveStyle
              }
            >
              Sign Up
            </NavLink>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
