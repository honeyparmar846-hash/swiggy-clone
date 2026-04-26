import React, { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md fixed w-full z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-3">

        
        <div className="text-2xl font-bold text-pink-600">FashionHub</div>

    
        <ul className="hidden md:flex gap-6 font-medium">
          <li className="hover:text-pink-600 cursor-pointer">Home</li>
          <li className="hover:text-pink-600 cursor-pointer">Men</li>
          <li className="hover:text-pink-600 cursor-pointer">Women</li>
          <li className="hover:text-pink-600 cursor-pointer">Accessories</li>
          <li className="hover:text-pink-600 cursor-pointer">Sale</li>
          <li className="hover:text-pink-600 cursor-pointer">Contact</li>
        </ul>

        
        <button className="md:hidden text-2xl" onClick={() => setOpen(!open)}>
          {open ? "✖" : "☰"}
        </button>
      </div>

      
      {open && (
        <ul className="md:hidden flex flex-col gap-3 px-4 pb-4">
          <li className="hover:text-pink-600 cursor-pointer">Home</li>
          <li className="hover:text-pink-600 cursor-pointer">Men</li>
          <li className="hover:text-pink-600 cursor-pointer">Women</li>
          <li className="hover:text-pink-600 cursor-pointer">Accessories</li>
          <li className="hover:text-pink-600 cursor-pointer">Sale</li>
          <li className="hover:text-pink-600 cursor-pointer">Contact</li>
        </ul>
      )}
    </nav>
  );
}
