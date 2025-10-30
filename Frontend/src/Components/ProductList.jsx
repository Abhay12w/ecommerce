// src/Components/ProductList.jsx

import React from "react";
import { products } from "/src/Product.js"; 
import ProductCard from "./ProductCard";

const ProductList = () => {
  return (
    // This section will live on your black page
    <section className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ProductList;