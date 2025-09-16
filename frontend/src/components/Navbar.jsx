import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { IoMenu, IoClose } from 'react-icons/io5';
import { CiSquarePlus } from 'react-icons/ci';
import { MdModeNight } from 'react-icons/md';
import { CiLight } from 'react-icons/ci';
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [toggleMode, setToggleMode] = useState(false);
  const handleToggleMode = () => {
    setToggleMode(!toggleMode);
    if (!toggleMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };
  return (
    <nav className="w-full bg-gray-300 text-black dark:text-white dark:bg-slate-800 shadow-lg z-10 transition-colors duration-300">
      <div className="flex justify-between items-center p-4 max-w-6xl mx-auto">
        {/* Logo */}
        <Link to="/">
          <h1 className="text-2xl font-bold drop-shadow-md hover:text-yellow-300 transition-colors">
            My App
          </h1>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center space-x-6">
          <li>
            <button
              onClick={handleToggleMode}
              className="cursor-pointer border border-blue-500 hover:border-yellow-300 rounded-md px-2 py-1 flex items-center justify-center"
            >
              {toggleMode ? '🌞' : '🌙'}
            </button>
          </li>
          <li>
            <Link
              to="/create-page"
              className="flex items-center  font-medium hover:text-yellow-300 transition-colors border border-blue-500 hover:border-yellow-300 rounded-md px-2 py-1"
            >
              +
            </Link>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-white focus:outline-none hover:text-yellow-300 transition-colors cursor-pointer"
          >
            {menuOpen ? (
              <IoClose className="h-6 w-6" />
            ) : (
              <IoMenu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Links */}
      <ul
        className={`md:hidden bg-blue-700 px-4 py-2 flex flex-col items-center space-y-2 transition-all duration-300 ease-in-out ${
          menuOpen
            ? 'max-h-96 opacity-100'
            : 'max-h-0 opacity-0 overflow-hidden'
        }`}
      >
        <li className="border w-full text-center rounded-md border-blue-500">
          <Link
            to="/"
            className="block text-white font-medium hover:text-yellow-300 transition-colors py-3"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>
        </li>
        <li className="border w-full text-center rounded-md border-blue-500">
          <Link
            to="/create-page"
            className="block text-white font-medium hover:text-yellow-300 transition-colors py-3"
            onClick={() => setMenuOpen(false)}
          >
            Create Product
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
