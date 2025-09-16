import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="mt-10 bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 border-t border-gray-200 dark:border-gray-700">
      <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col sm:flex-row justify-between items-center">
        {/* Left Section */}
        <p className="text-sm">
          &copy; {new Date().getFullYear()} MyShop. All rights reserved.
        </p>

        {/* Right Section */}
        <div className="flex gap-4 mt-3 sm:mt-0 text-sm">
          <Link
            to="/contact"
            className="hover:text-yellow-500 transition-colors cursor-pointer"
          >
            Contact
          </Link>
          <Link
            to="/privacy"
            className="hover:text-yellow-500 transition-colors cursor-pointer"
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
