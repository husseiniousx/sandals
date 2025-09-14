import React from 'react';

const SandalCard = ({ title, image, price }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-lg">
      <img src={image} alt={title} className="w-full h-48 object-cover rounded-md"/>
      <h2 className="text-lg font-semibold mt-2">{title}</h2>
      <p className="text-blue-600 mt-1">{price}</p>
    </div>
  );
}

export default SandalCard;
