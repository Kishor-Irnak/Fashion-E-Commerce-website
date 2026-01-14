import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Star, Check, Truck, ShieldCheck, RefreshCcw } from "lucide-react";
import { PRODUCTS, MOCK_REVIEWS } from "../constants";
import { useCart } from "../context/CartContext";
import { Button } from "../components/Button";

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = PRODUCTS.find((p) => p.id === id);
  const { addToCart } = useCart();

  const [selectedImage, setSelectedImage] = useState(product?.images[0]);
  const [selectedColor, setSelectedColor] = useState(product?.colors[0]);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"details" | "reviews">("details");
  const [error, setError] = useState<string | null>(null);

  if (!product) {
    return (
      <div className="text-center py-20">
        Product not found.{" "}
        <Link to="/products" className="underline">
          Go back
        </Link>
      </div>
    );
  }

  const reviews = MOCK_REVIEWS.filter((r) => r.productId === product.id);

  const handleAddToCart = () => {
    setError(null);
    if (!selectedSize) {
      setError("Please select a size to continue.");
      return;
    }

    // Safety check for color, though usually selected by default
    if (!selectedColor) {
      return;
    }

    addToCart({
      productId: product.id,
      title: product.title,
      price: product.price,
      quantity,
      selectedSize,
      selectedColor,
      image: product.images[0],
    });
  };

  return (
    <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-12 py-12 lg:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
        {/* Images */}
        <div className="space-y-6">
          <div className="aspect-[3/4] overflow-hidden bg-gray-100">
            <img
              src={selectedImage || product.images[0]}
              alt={product.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImage(img)}
                className={`aspect-square overflow-hidden transition-all duration-300 ${
                  selectedImage === img
                    ? "opacity-100 ring-1 ring-coffee-900 ring-offset-2"
                    : "opacity-60 hover:opacity-100"
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col lg:pt-8">
          <div className="mb-10">
            <div className="flex items-center text-xs font-bold tracking-widest uppercase text-coffee-500 mb-4">
              <span>{product.category}</span>
              <span className="mx-2">/</span>
              <span>{product.subcategory}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-medium text-coffee-900 mb-6 leading-tight tracking-tight">
              {product.title}
            </h1>
            <div className="flex items-baseline justify-between border-b border-coffee-100 pb-8">
              <span className="text-2xl font-medium text-coffee-900">
                ₹{product.price.toLocaleString()}
              </span>
              <div className="flex items-center">
                <div className="flex text-coffee-900 gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      fill={
                        i < Math.floor(product.rating) ? "currentColor" : "none"
                      }
                      strokeWidth={1}
                    />
                  ))}
                </div>
                <span className="ml-3 text-sm text-coffee-500 font-light underline underline-offset-4 cursor-pointer hover:text-coffee-900 transition-colors">
                  {product.ratingCount} Reviews
                </span>
              </div>
            </div>
          </div>

          <p className="text-coffee-600 mb-12 leading-loose font-light text-lg max-w-lg">
            {product.description}
          </p>

          {/* Selectors */}
          <div className="space-y-10 mb-12">
            {/* Color */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-coffee-900 mb-4">
                Color:{" "}
                <span className="font-normal text-coffee-500 ml-1">
                  {selectedColor}
                </span>
              </label>
              <div className="flex flex-wrap gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`h-10 px-6 border text-sm transition-all duration-200 uppercase tracking-wide ${
                      selectedColor === color
                        ? "border-coffee-900 bg-coffee-900 text-white"
                        : "border-coffee-200 text-coffee-600 hover:border-coffee-900 hover:text-coffee-900"
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Size */}
            <div>
              <div className="flex justify-between mb-4">
                <label
                  className={`block text-xs font-bold uppercase tracking-widest ${
                    error ? "text-red-600" : "text-coffee-900"
                  }`}
                >
                  Size {error && "*"}
                </label>
                <button className="text-xs text-coffee-500 underline underline-offset-4 hover:text-coffee-900 transition-colors">
                  Size Guide
                </button>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => {
                      setSelectedSize(size);
                      setError(null);
                    }}
                    className={`h-12 border text-sm font-medium transition-all duration-200 uppercase ${
                      selectedSize === size
                        ? "border-coffee-900 bg-coffee-900 text-white"
                        : error
                        ? "border-red-300 text-coffee-600 hover:border-red-400 bg-red-50"
                        : "border-coffee-200 text-coffee-600 hover:border-coffee-900 hover:text-coffee-900"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              {error && (
                <div className="mt-3 text-red-600 animate-pulse">
                  <p className="text-xs font-medium uppercase tracking-wide">
                    {error}
                  </p>
                </div>
              )}
            </div>

            {/* Quantity */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-coffee-900 mb-4">
                Quantity
              </label>
              <div className="flex items-center w-32 border border-coffee-200">
                <button
                  className="w-10 h-10 flex items-center justify-center text-coffee-900 hover:bg-coffee-50 transition-colors"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  -
                </button>
                <div className="flex-1 text-center text-sm font-medium text-coffee-900">
                  {quantity}
                </div>
                <button
                  className="w-10 h-10 flex items-center justify-center text-coffee-900 hover:bg-coffee-50 transition-colors"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-4 mb-12">
            <Button
              size="lg"
              fullWidth
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="h-14 text-sm"
            >
              {product.inStock ? "Add to Cart" : "Out of Stock"}
            </Button>
            <p className="text-center text-xs text-coffee-500 mt-2">
              Free shipping on all orders over ₹5,000
            </p>
          </div>

          {/* Details & Reviews Tabs */}
          <div className="border-t border-coffee-100 pt-10">
            <div className="flex space-x-12 mb-8">
              <button
                className={`pb-1 text-sm font-bold uppercase tracking-widest transition-all duration-300 ${
                  activeTab === "details"
                    ? "text-coffee-900 border-b border-coffee-900"
                    : "text-coffee-400 hover:text-coffee-900 border-b border-transparent"
                }`}
                onClick={() => setActiveTab("details")}
              >
                Details
              </button>
              <button
                className={`pb-1 text-sm font-bold uppercase tracking-widest transition-all duration-300 ${
                  activeTab === "reviews"
                    ? "text-coffee-900 border-b border-coffee-900"
                    : "text-coffee-400 hover:text-coffee-900 border-b border-transparent"
                }`}
                onClick={() => setActiveTab("reviews")}
              >
                Reviews
              </button>
            </div>

            <div className="min-h-[200px]">
              {activeTab === "details" ? (
                <div className="space-y-4 text-coffee-600 font-light text-sm leading-relaxed animate-in fade-in duration-300">
                  <p>
                    <span className="font-medium text-coffee-900">
                      Material:
                    </span>{" "}
                    100% Organic Cotton
                  </p>
                  <p>
                    <span className="font-medium text-coffee-900">Care:</span>{" "}
                    Machine wash cold, tumble dry low.
                  </p>
                  <p>
                    <span className="font-medium text-coffee-900">Fit:</span>{" "}
                    True to size. Model is 5'9" and wearing size S.
                  </p>
                  <p className="pt-4">
                    Ethically manufactured in Portugal. All our packaging is
                    100% recyclable.
                  </p>
                </div>
              ) : (
                <div className="space-y-8 animate-in fade-in duration-300">
                  {reviews.length > 0 ? (
                    reviews.map((review) => (
                      <div
                        key={review.id}
                        className="border-b border-coffee-50 last:border-0 pb-8 last:pb-0"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span className="font-medium text-coffee-900">
                            {review.userName}
                          </span>
                          <span className="text-xs text-coffee-400">
                            {review.createdAt}
                          </span>
                        </div>
                        <div className="flex text-coffee-900 mb-3 gap-0.5">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              size={10}
                              fill={i < review.rating ? "currentColor" : "none"}
                              strokeWidth={1}
                            />
                          ))}
                        </div>
                        <h4 className="font-bold text-sm mb-2">
                          {review.title}
                        </h4>
                        <p className="text-sm text-coffee-600 font-light leading-relaxed">
                          {review.comment}
                        </p>
                      </div>
                    ))
                  ) : (
                    <p className="text-coffee-500 italic">
                      No reviews yet for this product.
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
