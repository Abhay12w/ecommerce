// src/Components/ProductCard.jsx

import React from "react";
import { HiStar } from "react-icons/hi"; // You'll need to install this!

const ProductCard = ({ product }) => {
  return (
    // Added bg-white and text-black to look correct on your black page
    <div className="bg-white text-black border border-gray-200 rounded-md shadow-sm overflow-hidden group transition-all duration-300 hover:shadow-lg">
      <div className="relative">
        <img
          src={product.imageUrl}
          alt={product.title}
          className="w-full h-auto aspect-[3/4] object-cover" // 3/4 aspect ratio for fashion
        />

        {/* --- Badges (NEW, AD, RATING) --- */}
        {product.isNew && (
          <span className="absolute top-2 left-2 bg-green-500 text-white text-xs font-semibold px-2.5 py-1 rounded-sm">
            NEW
          </span>
        )}
        {product.isAd && (
          <span className="absolute top-2 right-2 bg-gray-100 text-gray-700 text-xs font-bold px-2.5 py-1 rounded-sm border border-gray-300">
            AD
          </span>
        )}
        {product.rating && (
          <span className="absolute bottom-2 left-2 bg-white/90 text-gray-800 text-xs font-semibold px-2 py-1 rounded-sm flex items-center gap-1">
            {product.rating} <HiStar className="text-green-500" /> |{" "}
            {product.ratingCount}
          </span>
        )}

        {/* --- Wishlist Button (Shows on Hover) --- */}
        <div className="absolute inset-0 bg-white/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button className="border border-gray-800 text-gray-900 px-6 py-2 text-sm font-bold bg-white/80 hover:bg-black hover:text-white transition-all">
            WISHLIST
          </button>
        </div>
      </div>

      {/* --- Product Info --- */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800">{product.brand}</h3>
        <p className="text-sm text-gray-600 mt-1 truncate" title={product.title}>
          {product.title}
        </p>

        <div className="flex items-baseline gap-2 mt-3">
          <span className="text-lg font-bold text-gray-900">
            Rs. {product.price}
          </span>
          <span className="text-sm text-gray-500 line-through">
            Rs. {product.originalPrice}
          </span>
          <span className="text-sm font-semibold text-orange-500">
            ({product.discount}% OFF)
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;