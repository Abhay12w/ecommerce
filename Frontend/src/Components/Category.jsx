
import { Link } from "react-router-dom";
import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Categories = () => {
  const [categories, setCategories] = useState([])
  useEffect(() => {
    const fetchCategories = async (req, res) => {
try {
  const res = await axios.get('http://localhost:5000/api/category');
  setCategories(res.data)
} catch (error) {
  console.error("Failed to fetch categories", error);

}
    }
    fetchCategories()
  },[]);


  return (
    <section className="bg-black text-white py-12 px-6">
      <h2 className="text-center text-3xl font-serif text-[#c5a572] mb-10 tracking-[3px]">
        SHOP BY CATEGORY
      </h2>

      <div className="flex flex-wrap justify-center gap-10 md:gap-14">
        {categories.map((category, index) => (
          <Link
          
            to={`/product?category=${category.name}`}
            key={index}
            className="flex flex-col items-center group cursor-pointer transition-all"
          >
            <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-[#c5a572] group-hover:scale-110 transition-transform duration-300">
              <img
                src={category.img}
                alt={category.name}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-3 text-sm md:text-base text-gray-300 group-hover:text-[#c5a572] font-medium">
              {category.name}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Categories;
