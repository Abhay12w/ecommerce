
import React, { useEffect, useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import axios from "axios";
import { Link } from 'react-router-dom'
export default function ProductPage() {
    const [products, setProducts] = useState([]);
    const { category: pathCategory } = useParams();
    const { search } = useLocation();
    const q = new URLSearchParams(search).get("category");  // if URL is /products?category=Electronics
    const category = pathCategory || q;
    const [product, setProduct] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!category) return;

        const fetchProducts = async () => {
            try {
                setLoading(true);
                const encoded = encodeURIComponent(category);
                const url = `http://localhost:5000/api/product/getProductsByCatName/${encoded}`;

                // Send cookies (token) with request if your backend uses cookie auth
                const res = await axios.get(url);

                console.log("products response", res.data.products);

                setProducts(res.data.products || res.data || []);
            } catch (error) {
                console.error("Failed to fetch products", error);
                setProducts([]);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [category]);
    return (
        <div>
            {/* <Navbar /> */}
            <h2 className="mb-4">Products for {category}</h2>

            <div className="container grid grid-cols-3 gap-4">
                {products.length > 0 ? (
                    products.map((prod) => (
                        <div key={prod._id || prod.id} className="product-card border p-4 rounded shadow flex flex-col justify-between">
                            <div>
                                <img src={prod.images?.[0] || '/placeholder.png'} alt={prod.name} className="w-full h-48 object-cover rounded" />
                                <h3 className="font-bold mt-2">{prod.name}</h3>
                                <p>₹{prod.price}</p>
                                <p className="text-sm text-gray-500">{prod.catName || prod.category}</p>
                            </div>

                            <div className="bottom-btns mt-4">
                                <Link to={`/productDetails/${prod._id}`} className="view-link">View Details</Link>
                                <button
                                    className="bg-pink-600 text-white px-6 py-2 rounded hover:bg-pink-700 mt-2"
                                    onClick={() => handleCart(prod)}
                                >
                                    ADD TO BAG
                                </button>
                            </div>
                        </div>

                    ))

                ) : (
                    <p>No products found for {category}</p>
                )}
            </div>
        </div>
    )
}
