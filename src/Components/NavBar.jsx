import React from 'react'
import { PiCloudSunDuotone } from "react-icons/pi";
import { FaUserAstronaut } from "react-icons/fa";
import { IoSettingsOutline } from "react-icons/io5";

const NavBar = () => {
  return (
    <div className="nav flex items-center justify-between px-[100px] h-[90px]  border-b-[1px] border-gray-800">
      <div className="logo">
        <h3 className="text-[25px] font-[700] bg-gradient-to-tr from-purple-500 via-teal-500 to-red-500 text-transparent bg-clip-text">
          Component Generator
        </h3>
      </div>
      <div className="icons flex items-center gap-[15px]">
        <div className="icon">
          <PiCloudSunDuotone />
        </div>
        <div className="icon">
          <FaUserAstronaut />
        </div>
        <div className="icon">
          <IoSettingsOutline />
        </div>
      </div>
    </div>
  );
}

export default NavBar