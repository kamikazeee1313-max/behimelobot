import React from 'react';
import { FaSearch } from 'react-icons/fa';

const Header = () => {
  return (
    <div className="flex justify-between items-center py-4">
      <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
        Melodify
      </h1>
      <div className="relative group">
        <input
          type="text"
          placeholder="Search..."
          className="bg-gray-800/60 text-white rounded-full py-2 px-4 pl-10 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300 w-48 focus:w-64 group-hover:shadow-[0_0_15px_theme(colors.purple.700)]"
        />
        <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 group-hover:text-white" />
      </div>
    </div>
  );
};

export default Header;
