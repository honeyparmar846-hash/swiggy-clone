import React, { useState } from 'react';
import { RxCaretDown } from "react-icons/rx";
import { IoSearchOutline } from "react-icons/io5";
import { CiDiscount1 } from "react-icons/ci";
import { Link } from "react-router-dom"; // <-- import Link

export default function Header() {
  const [toggle, setToggle] = useState(false);

  const showSideMenu = () => setToggle(true);
  const hideSideMenu = () => setToggle(false);

  const links = [
    { icon: <IoSearchOutline />, name: "Search" },
    { icon: <CiDiscount1 />, name: "Offers" },
    { icon: "", name: "Help" },
    { icon: "", name: "Sign In" },
    { icon: "", name: "Cart" }
  ];

  return (
    <>
      <div
        className="black-overlay w-full h-full fixed duration-500"
        onClick={hideSideMenu}
        style={{
          opacity: toggle ? 1 : 0,
          visibility: toggle ? "visible" : "hidden",
        }}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="w-[500px] bg-white h-full absolute duration-[400ms]"
          style={{ left: toggle ? "0%" : "-100%" }}
        ></div>
      </div>

      <header className="p-[15px] shadow-xl text-[#686b78]">
        <div className="max-w-[1000px] mx-auto flex items-center">

        
          <div className="w-[100px] border-blue-500">
            <img
              src="images/Swiggy-logo.png"
              className="w-full"
              alt="Swiggy Logo"
            />
          </div>

          
          <div
            className="ml-4 cursor-pointer flex items-center"
            onClick={showSideMenu}
          >
            <span className="font-bold border-b-4 border-black">
              Ratanda Jodhpur, Rajasthan, India
            </span>
            <RxCaretDown fontSize={25} className="text-[rgb(252,128,25)] ml-1" />
          </div>

          
          <nav className="flex list-none gap-5 ml-auto font-bold text-[18px] items-center">
            {links.map((link, index) => (
              <li key={index} className="flex hover:text-[#fc8019] items-center gap-2">
                {link.icon} {link.name}
              </li>
            ))}

            
            <li>
              <Link to="/order">
                <button className="bg-orange-500 text-white px-3 py-1 rounded-lg">
                  View Order
                </button>
              </Link>
            </li>
          </nav>
        </div>
      </header>
    </>
  );
}
