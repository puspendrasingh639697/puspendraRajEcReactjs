import React from "react";
import { useNavigate } from "react-router-dom";

function Wishlist({ wishlist, removeFromWishlist }) {
  const navigate = useNavigate();

  // अगर wishlist empty है
  if (!wishlist || wishlist.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center bg-white rounded-xl shadow-sm border p-12 max-w-md w-full mx-4">
          <div className="text-6xl mb-6">💔</div>
          <h3 className="text-2xl font-bold text-gray-900 mb-3">Your wishlist is empty</h3>
          <p className="text-gray-600 mb-8">You haven't added any products to your wishlist yet.</p>
          <button 
            onClick={() => navigate('/')}
            className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-200 w-full"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 py-3">
          <div className="flex justify-between items-center">
            {/* Left Navigation */}
            <div className="flex items-center gap-6 text-sm">
              <span className="font-medium text-gray-700">All</span>
              <span className="font-medium text-gray-700">Browse</span>
              <span className="font-medium text-gray-700">Categories</span>
            </div>
            
            {/* Right Navigation */}
            <div className="flex items-center gap-6 text-sm">
              <span className="font-medium text-gray-700">Home</span>
              <span className="font-medium text-gray-700">About</span>
              <span className="font-medium text-gray-700">Shop</span>
              <span className="font-medium text-gray-700">Vendors</span>
              <span className="font-medium text-gray-700">Mega menu</span>
              <span className="font-medium text-gray-700">Blog</span>
              <span className="font-medium text-gray-700">Pages</span>
              <span className="font-medium text-gray-700">Contact</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Wishlist</h1>
          <p className="text-gray-600 mt-2">{wishlist.length} items in your wishlist</p>
        </div>

        {/* Wishlist Table */}
        <div className="bg-white rounded-lg border overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-gray-50 border-b font-semibold text-gray-700 text-sm">
            <div className="col-span-5">Product</div>
            <div className="col-span-2 text-center">Price</div>
            <div className="col-span-2 text-center">Stock Status</div>
            <div className="col-span-3 text-center">Action</div>
          </div>

          {/* Table Body */}
          <div className="divide-y">
            {wishlist.map((product) => (
              <div key={product.id} className="grid grid-cols-12 gap-4 px-6 py-6 items-center hover:bg-gray-50 transition-colors">
                {/* Product Column */}
                <div className="col-span-5">
                  <div className="flex items-center gap-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-16 h-16 object-cover rounded-lg border"
                    />
                    <div>
                      <h3 className="font-semibold text-gray-900 text-sm mb-1">
                        {product.name}
                      </h3>
                      <div className="flex items-center gap-1">
                        <div className="flex">
                          {"★".repeat(Math.round(product.rating))}
                          {"☆".repeat(5 - Math.round(product.rating))}
                        </div>
                        <span className="text-xs text-gray-500 ml-1">({product.rating}.0)</span>
                      </div>
                      <p className="text-xs text-gray-600 mt-1">By {product.brand}</p>
                    </div>
                  </div>
                </div>

                {/* Price Column */}
                <div className="col-span-2 text-center">
                  <span className="text-lg font-bold text-green-600">{product.price}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-gray-400 line-through block mt-1">
                      {product.originalPrice}
                    </span>
                  )}
                </div>

                {/* Stock Column */}
                <div className="col-span-2 text-center">
                  <span className="text-sm text-green-600 font-medium">In Stock</span>
                </div>

                {/* Action Column */}
                <div className="col-span-3 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded text-sm font-medium transition-colors">
                      Add to cart
                    </button>
                    <button 
                      onClick={() => removeFromWishlist(product.id)}
                      className="text-red-500 hover:text-red-700 p-1 transition-colors"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weather Info */}
        <div className="mt-6 flex justify-end items-center gap-4 text-sm text-gray-600">
          <span>27°C Cloudy</span>
          <span>ENG</span>
          <span>3:56 AM</span>
          <span>10/6/2025</span>
        </div>
      </div>
    </div>
  );
}

export default Wishlist;