import React, { useEffect, useState } from "react";
import axios from "axios";

const Products = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("https://product-project-backend-jz1j.onrender.com/products")
      .then((res) => {
        setProducts(res.data.products);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-5xl font-black text-center mb-10">
          All Products
        </h1>

        {products.length === 0 ? (
          <h2 className="text-center text-gray-400 text-2xl">
            No Products Found
          </h2>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <div
                key={product._id}
                className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden hover:scale-105 duration-300"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-60 object-cover"
                />

                <div className="p-5">

                  <div className="flex justify-between items-center">
                    <span className="bg-purple-600 px-3 py-1 rounded-full text-sm">
                      {product.category}
                    </span>

                    {product.isFeatured && (
                      <span className="bg-yellow-500 text-black px-3 py-1 rounded-full text-sm font-semibold">
                        Featured
                      </span>
                    )}
                  </div>

                  <h2 className="text-2xl font-bold mt-4">
                    {product.title}
                  </h2>

                  <p className="text-gray-400 mt-2 line-clamp-2">
                    {product.description}
                  </p>

                  <div className="mt-4">
                    <p className="text-gray-500 line-through">
                      ₹{product.mrp}
                    </p>

                    <p className="text-green-400 text-2xl font-bold">
                      ₹{product.salePrice}
                    </p>
                  </div>

                  <div className="flex justify-between items-center mt-4 text-sm text-gray-400">
                    <span>Brand: {product.brand}</span>
                    <span>Stock: {product.stock}</span>
                  </div>

                  <button className="w-full mt-5 bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 py-3 rounded-xl font-bold">
                    View Details
                  </button>

                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default Products;