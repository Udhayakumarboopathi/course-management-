import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="bg-white shadow">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <span className="text-2xl font-bold text-blue-600">TrainTrack</span>
        </div>

        {/* Menu */}
        <nav className="hidden md:flex space-x-8">
          <Link to="/" className="text-gray-700 hover:text-blue-600">
            Home
          </Link>
          <a href="#courses" className="text-gray-700 hover:text-blue-600">
            Courses
          </a>
          <a href="#about" className="text-gray-700 hover:text-blue-600">
            About
          </a>
          <a href="#contact" className="text-gray-700 hover:text-blue-600">
            Contact
          </a>
        </nav>

        {/* Buttons */}
        <div className="flex space-x-4">
          <Link
            to="/login"
            className="flex items-center text-sm font-medium text-gray-700 hover:text-blue-600"
          >
            <span className="mr-1"></span> Login
          </Link>
          <Link
            to="/signup"
            className="bg-gradient-to-r from-blue-600 to-yellow-500 text-white px-4 py-2 rounded-lg font-semibold"
          >
            <span className="mr-1"></span> sign up
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
