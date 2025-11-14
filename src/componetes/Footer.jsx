import React from "react";
import { FaTwitter, FaLinkedin, FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <p>© {new Date().getFullYear()} Lolita — Digital Marketer. All rights reserved.</p>
        <div className="flex gap-4 text-xl">
          <a href="#" aria-label="Twitter" className="hover:text-indigo-500 transition">
            <FaTwitter />
          </a>
          <a href="#" aria-label="LinkedIn" className="hover:text-indigo-500 transition">
            <FaLinkedin />
          </a>
          <a href="#" aria-label="GitHub" className="hover:text-indigo-500 transition">
            <FaGithub />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
