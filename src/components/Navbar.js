import React from 'react';

const Navbar = () => {
  return (
    <nav className="bg-blue-600 p-4">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-white text-xl font-bold">Sandals Store</h1>
        <ul className="flex space-x-4 text-white">
          <li><a href="/" className="hover:text-gray-200">Home</a></li>
          <li><a href="#products" className="hover:text-gray-200">Products</a></li>
          <li><a href="#about" className="hover:text-gray-200">About</a></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
