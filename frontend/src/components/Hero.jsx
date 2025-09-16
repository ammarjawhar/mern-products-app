import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative bg-gray-100 dark:bg-gray-900 py-20 px-6 sm:px-12 lg:px-16 text-center overflow-hidden">
      {/* خلفية بسيطة */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/30 to-transparent dark:from-yellow-500/20"></div>
      </div>

      <div className="relative max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white leading-tight">
          Find Your Perfect <span className="text-yellow-500">Product</span>
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Explore the best deals on the hottest products. High quality, fair
          prices, and fast delivery right to your door!
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex justify-center gap-4">
          <Link
            to="/create-page"
            className="bg-yellow-500 hover:bg-yellow-600 text-black dark:text-gray-900 font-semibold py-3 px-6 rounded-md shadow-md transition-colors cursor-pointer"
          >
            Add Product
          </Link>
          <Link
            to="/"
            className="bg-gray-800 hover:bg-gray-900 text-white py-3 px-6 rounded-md shadow-md transition-colors cursor-pointer"
          >
            Browse Products
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
