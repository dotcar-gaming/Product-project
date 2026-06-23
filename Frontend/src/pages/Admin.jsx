import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Admin = () => {
  const navigate = useNavigate();

  const [preview, setPreview] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    mrp: "",
    salePrice: "",
    category: "",
    stock: "",
    brand: "",
    isFeatured: false,
  });

  const changeHandler = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const imageHandler = (e) => {
    const file = e.target.files[0];

    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    const data = new FormData(e.target);
    data.set("isFeatured", formData.isFeatured ? "true" : "false");

    try {
      await axios.post(
        "https://product-project-backend-jz1j.onrender.com/create-product",
        data
      );

      navigate("/products");
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white py-10 px-5">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-black text-center mb-10 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 bg-clip-text text-transparent">
          Product Upload Dashboard
        </h1>

        <form
          onSubmit={submitHandler}
          className="grid lg:grid-cols-2 gap-8"
        >
          {/* Left Section */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
            <h2 className="text-2xl font-bold mb-6">
              Product Information
            </h2>

            <div className="space-y-5">
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={changeHandler}
                placeholder="Product Title"
                required
                className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700 outline-none"
              />

              <textarea
                rows="5"
                name="description"
                value={formData.description}
                onChange={changeHandler}
                placeholder="Product Description"
                required
                className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700 outline-none"
              />

              <div className="grid grid-cols-2 gap-4">
                <input
                  type="number"
                  name="mrp"
                  value={formData.mrp}
                  onChange={changeHandler}
                  placeholder="MRP"
                  required
                  className="p-4 rounded-xl bg-slate-800 border border-slate-700 outline-none"
                />

                <input
                  type="number"
                  name="salePrice"
                  value={formData.salePrice}
                  onChange={changeHandler}
                  placeholder="Sale Price"
                  required
                  className="p-4 rounded-xl bg-slate-800 border border-slate-700 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={changeHandler}
                  placeholder="Category"
                  required
                  className="p-4 rounded-xl bg-slate-800 border border-slate-700 outline-none"
                />

                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={changeHandler}
                  placeholder="Stock"
                  className="p-4 rounded-xl bg-slate-800 border border-slate-700 outline-none"
                />
              </div>

              <input
                type="text"
                name="brand"
                value={formData.brand}
                onChange={changeHandler}
                placeholder="Brand Name"
                className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700 outline-none"
              />
            </div>
          </div>

          {/* Right Section */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
            <h2 className="text-2xl font-bold mb-6">
              Product Image
            </h2>

            <label className="border-2 border-dashed border-slate-700 h-80 rounded-3xl flex items-center justify-center cursor-pointer overflow-hidden">
              {preview ? (
                <img
                  src={preview}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-center">
                  <div className="text-6xl mb-4">📦</div>

                  <h3 className="text-2xl font-bold">
                    Upload Image
                  </h3>

                  <p className="text-gray-400 mt-2">
                    Click Here To Select Product Image
                  </p>
                </div>
              )}

              <input
                type="file"
                name="image"
                accept="image/*"
                hidden
                required
                onChange={imageHandler}
              />
            </label>

            <div className="flex justify-between items-center bg-slate-800 mt-6 p-5 rounded-2xl">
              <div>
                <h3 className="font-semibold">
                  Featured Product
                </h3>

                <p className="text-sm text-gray-400">
                  Show On Homepage
                </p>
              </div>

              <input
                type="checkbox"
                name="isFeatured"
                checked={formData.isFeatured}
                onChange={changeHandler}
                className="w-6 h-6"
              />
            </div>

            <button
              type="submit"
              className="w-full mt-8 py-4 rounded-2xl text-lg font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 hover:scale-105 duration-300"
            >
              Upload Product 🚀
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Admin;
