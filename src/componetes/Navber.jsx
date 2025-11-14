import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import lol from "../assets/lol.png"
const Navbar = () => {
  const [open, setOpen] = useState(false);

  const menuItems = [
    { name: "Home", link: "#home" },
    { name: "Services", link: "#services" },
    { name: "Work", link: "#work" },
    { name: "About", link: "#about" },
    { name: "Testimonials", link: "#testimonials" },
    { name: "Contact", link: "#contact" },
  ];

  return (
    <nav className="w-full fixed top-0 left-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        
        <img className="h-[50px]" src={lol} alt="" />
 
        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-gray-800 font-medium">
          {menuItems.map((item) => (
            <li key={item.name}>
              <a
                href={item.link}
                className="hover:text-indigo-600 transition"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Icon */}
        <div
          className="md:hidden cursor-pointer text-2xl"
          onClick={() => setOpen(!open)}
        >
          {open ? <FaTimes /> : <FaBars />}
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <ul className="md:hidden bg-white p-6 space-y-4 shadow-xl">
          {menuItems.map((item) => (
            <li key={item.name}>
              <a
                href={item.link}
                onClick={() => setOpen(false)}
                className="block text-gray-800 text-lg"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
