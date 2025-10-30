// src/pages/ProductDetails.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/product/getProductById/${id}`);
        setProduct(res.data);
      } catch (err) {
        console.error("Error fetching product details:", err);
      }
    };
    fetchProduct();
  }, [id]);

  if (!product) {
    return <p className="text-center mt-20">Loading...</p>;
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-6">
      <div className="bg-white p-6 rounded-2xl shadow-lg max-w-3xl w-full">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-96 object-cover rounded-lg"
        />
        <h2 className="text-3xl font-semibold mt-4">{product.name}</h2>
        <p className="text-gray-600 mt-2">{product.categoryName}</p>
        <p className="text-xl font-bold mt-3">₹{product.price}</p>
        <p className="text-gray-700 mt-4">
          Size: <span className="font-semibold">{product.size}</span>
        </p>
        <p className="text-gray-700 mt-4">
          {product.description || "No description available"}
        </p>
        <button className="mt-6 bg-pink-600 text-white px-6 py-2 rounded-xl hover:bg-pink-700">
          Add to Bag
        </button>
      </div>
    </div>
  );
};

export default ProductDetails;
