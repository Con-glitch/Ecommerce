import React from "react";
import { FaChevronRight } from "react-icons/fa";
import { NavLink } from "react-router-dom";

const Categories = () => {
  return (
    <>
      <ul>
        <li className="my-4">
          <NavLink to="/women-fashion" className='flex justify-between items-center'>
            Women's Fashion
            <FaChevronRight />
          </NavLink>
        </li>
        <li className="my-4">
          <NavLink to="/men-fashion" className='flex justify-between items-center'>
            Men's Fashion
            <FaChevronRight />
          </NavLink>
        </li>
        <li className="my-4">
          <NavLink to="/electronics">Electronics</NavLink>
        </li>
        <li className="my-4">
          <NavLink to="/home&lifestyle">Home & Lifestyle</NavLink>
        </li>
        <li className="my-4">
          <NavLink to="/medicine">Medicine</NavLink>
        </li>
        <li className="my-4">
          <NavLink to="/sport&outdoor">Sports & Outdoor</NavLink>
        </li>
        <li className="my-4">
          <NavLink to="/baby&toys">Baby's & Toys</NavLink>
        </li>
        <li className="my-4">
          <NavLink to="/groceries&pets">Groceries & Pets</NavLink>
        </li>
        <li className="my-4">
          <NavLink to="/health&beauty">Health & Beauty</NavLink>
        </li>
      </ul>
    </>
  );
};

export default Categories;
