import React, { useState } from "react";
import { X, Star, ChevronLeft, ChevronRight, Image as ImageIcon } from "lucide-react";

function ProductQuickView({ product, onClose }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!product) return null;

  // Product images with emoji fallbacks
  const productImages = product.images || [
    product.image || "🥑", // Avocado emoji as fallback
    "🌱", // Seed emoji
    "🌾", // Grain emoji
    "🍚"  // Rice emoji
  ];

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === productImages.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? productImages.length - 1 : prev - 1
    );
  };

  const goToImage = (index) => {
    setCurrentImageIndex(index);
  };

  // Check if current image is emoji (string) or URL
  const isEmoji = (img) => typeof img === 'string' && img.length <= 5;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
      {/* Popup Box */}
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-xl font-bold">Product Details</h2>
          <button
            onClick={onClose}
            className="bg-gray-200 hover:bg-gray-300 rounded-full p-2 transition"
          >
            <X size={20} />
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6 p-6">
          {/* Product Image Slider */}
          <div className="relative">
            {/* Main Image */}
            <div className="relative h-64 md:h-80 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
              {isEmoji(productImages[currentImageIndex]) ? (
                <div className="text-8xl md:text-9xl">
                  {productImages[currentImageIndex]}
                </div>
              ) : (
                <img
                  src={productImages[currentImageIndex]}
                  alt={`${product.title} - View ${currentImageIndex + 1}`}
                  className="w-full h-full object-cover"
                />
              )}
              
              {/* Slider Navigation Buttons */}
              {productImages.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 shadow-lg transition"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 shadow-lg transition"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}

              {/* Image Counter */}
              {productImages.length > 1 && (
                <div className="absolute bottom-2 right-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-sm">
                  {currentImageIndex + 1} / {productImages.length}
                </div>
              )}

              {/* Image Placeholder Icon */}
              {productImages.every(img => isEmoji(img)) && (
                <div className="absolute top-2 left-2 bg-white bg-opacity-80 rounded-full p-2">
                  <ImageIcon size={16} className="text-gray-600" />
                </div>
              )}
            </div>

            {/* Thumbnail Strip */}
            {productImages.length > 1 && (
              <div className="flex gap-2 mt-4 overflow-x-auto">
                {productImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => goToImage(index)}
                    className={`flex-shrink-0 w-16 h-16 rounded border-2 ${
                      index === currentImageIndex 
                        ? 'border-green-500' 
                        : 'border-gray-300'
                    } overflow-hidden bg-gray-100 flex items-center justify-center`}
                  >
                    {isEmoji(image) ? (
                      <span className="text-2xl">{image}</span>
                    ) : (
                      <img
                        src={image}
                        alt={`Thumbnail ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Information */}
          <div>
            <h2 className="text-2xl font-semibold mb-2">{product.title}</h2>
            <p className="text-gray-600 mb-2">By {product.brand}</p>

            {/* Rating */}
            <div className="flex items-center gap-1 mb-3">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={18}
                  className={
                    star <= Math.round(product.rating)
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-gray-300"
                  }
                />
              ))}
              <span className="text-sm text-gray-500 ml-2">
                ({product.reviews} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl font-bold text-green-600">
                {product.currentPrice}
              </span>
              {product.originalPrice && (
                <span className="text-gray-400 line-through text-lg">
                  {product.originalPrice}
                </span>
              )}
            </div>

            {/* Discount Badge */}
            {product.discount && (
              <div className="bg-red-100 text-red-600 px-3 py-1 rounded-full inline-block mb-4">
                {product.discount}% OFF
              </div>
            )}

            {/* Product Description */}
            <div className="mb-6">
              <h3 className="font-semibold mb-2">Description:</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {product.description || "This product is made from high-quality materials and is perfect for your daily needs. It offers great value and excellent performance."}
              </p>
            </div>

            {/* Vendor and MFG Information */}
            {(product.vendor || product.mfg) && (
              <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                {product.vendor && (
                  <div>
                    <span className="font-semibold">Vendor:</span>
                    <p className="text-gray-600">{product.vendor}</p>
                  </div>
                )}
                {product.mfg && (
                  <div>
                    <span className="font-semibold">Manufacturing Date:</span>
                    <p className="text-gray-600">{product.mfg}</p>
                  </div>
                )}
              </div>
            )}

            {/* Quantity Selector */}
            <div className="flex items-center gap-4 mb-6">
              <span className="font-semibold">Quantity:</span>
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button className="px-3 py-1 hover:bg-gray-100">-</button>
                <span className="px-4 py-1">1</span>
                <button className="px-3 py-1 hover:bg-gray-100">+</button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <div className="flex gap-3 mb-4">
              <button className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition flex-1 font-semibold">
                Add to Cart
              </button>
              <button className="border border-green-500 text-green-500 px-6 py-3 rounded-lg hover:bg-green-50 transition font-semibold">
                Wishlist
              </button>
            </div>

            {/* Additional Information */}
            <div className="mt-6 pt-4 border-t">
              <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <span className="text-lg">🚚</span>
                  <div>
                    <div className="font-semibold">Free Shipping</div>
                    <div className="text-xs">Delivery in 2-3 days</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-lg">↩️</span>
                  <div>
                    <div className="font-semibold">Easy Returns</div>
                    <div className="text-xs">30-day return policy</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-lg">🛡️</span>
                  <div>
                    <div className="font-semibold">Warranty</div>
                    <div className="text-xs">1 year warranty</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Product Features */}
            <div className="mt-4 pt-4 border-t">
              <h4 className="font-semibold mb-2">Product Features:</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>✅ 100% Organic & Natural</li>
                <li>✅ Premium Quality</li>
                <li>✅ Freshly Packed</li>
                <li>✅ Rich in Nutrients</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductQuickView;