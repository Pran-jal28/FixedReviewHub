import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const HeroCarousel = ({ products = [] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const nextSlide = useCallback(() => {
    if (products.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % products.length);
  }, [products.length]);

  const prevSlide = useCallback(() => {
    if (products.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
  }, [products.length]);

  useEffect(() => {
    if (!isAutoPlaying || products.length === 0) return;

    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextSlide, products.length]);

  // ✅ FIX 1: safe fallback UI
  if (!products || products.length === 0) {
    return (
      <div className="h-[500px] flex items-center justify-center text-gray-500 text-xl">
        No Products Available
      </div>
    );
  }

  const currentProduct = products[currentIndex] || {};

  return (
    <div
      className="relative h-[500px] lg:h-[600px] overflow-hidden bg-gradient-to-br from-dark-900 to-dark-800"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://via.placeholder.com/1200x600"
          alt={currentProduct.productName || "Product"}
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-900 via-dark-900/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative h-full max-w-7xl mx-auto px-4 flex items-center">
        <div className="max-w-2xl">

          <span className="text-primary-400 mb-4 block">
            Featured Product
          </span>

          <h1 className="text-4xl font-bold text-white mb-4">
            {currentProduct.productName || "Product Name"}
          </h1>

          <p className="text-gray-300 mb-6">
            {currentProduct.description || "No description available"}
          </p>

          <div className="mb-6 text-white text-2xl font-bold">
            ₹ {currentProduct.price ? currentProduct.price.toLocaleString() : "0"}
          </div>

          <Link
            to={`/product/${currentProduct.productId || ""}`}
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-lg"
          >
            View Details
            <ArrowRight size={18} />
          </Link>

        </div>
      </div>

      {/* Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-white"
      >
        <ChevronLeft size={30} />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-white"
      >
        <ChevronRight size={30} />
      </button>
    </div>
  );
};

export default HeroCarousel;