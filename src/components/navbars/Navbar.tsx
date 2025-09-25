import React, { useState } from 'react';
import UserMenu from './UserMenu';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white p-4 shadow-md fixed w-full top-0 z-10 border-b border-gray-200 pl-60">
      <div className="container mx-auto flex items-center justify-between">
        <div className="text-gray-800 font-bold text-xl">
          <a href="#">Logo</a>
        </div>
        <div className="hidden md:flex space-x-6">
          <a href="#" className="text-gray-800 hover:text-blue-500">
            Accueil
          </a>
          <a href="#" className="text-gray-800 hover:text-blue-500">
            Services
          </a>
          <a href="#" className="text-gray-800 hover:text-blue-500">
            À propos
          </a>
          <a href="#" className="text-gray-800 hover:text-blue-500">
            Contact
          </a>
        </div>
        <div className="flex items-center space-x-6">
          <UserMenu />
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-800 focus:outline-none"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={isOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden mt-4 space-y-4">
          <a href="#" className="block text-gray-800 hover:text-blue-500">
            Accueil
          </a>
          <a href="#" className="block text-gray-800 hover:text-blue-500">
            Services
          </a>
          <a href="#" className="block text-gray-800 hover:text-blue-500">
            À propos
          </a>
          <a href="#" className="block text-gray-800 hover:text-blue-500">
            Contact
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
