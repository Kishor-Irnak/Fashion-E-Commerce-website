import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ShoppingBag, Menu, X, User, Search } from "lucide-react";
import { useCart } from "../context/CartContext";

export const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cartCount, setIsCartOpen } = useCart();
  const location = useLocation();

  // Basic route check to hide navbar on admin, optional
  const isAdmin = location.pathname.startsWith("/admin");

  return (
    <nav className="sticky top-0 z-50 w-full bg-cream/90 backdrop-blur-xl border-b border-coffee-100 transition-all duration-300">
      <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex justify-between items-center h-20">
          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-coffee-900 hover:text-coffee-600 p-2"
            >
              {isMobileMenuOpen ? (
                <X size={24} strokeWidth={1.5} />
              ) : (
                <Menu size={24} strokeWidth={1.5} />
              )}
            </button>
          </div>

          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link
              to="/"
              className="font-serif text-2xl md:text-3xl font-bold text-coffee-900 tracking-tighter"
            >
              FashionVerse
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-12">
            <Link
              to="/"
              className="text-coffee-900 hover:text-coffee-600 text-sm font-medium tracking-widest uppercase transition-colors"
            >
              Home
            </Link>
            <Link
              to="/products"
              className="text-coffee-900 hover:text-coffee-600 text-sm font-medium tracking-widest uppercase transition-colors"
            >
              Shop
            </Link>
            <Link
              to="/products?category=Women"
              className="text-coffee-900 hover:text-coffee-600 text-sm font-medium tracking-widest uppercase transition-colors"
            >
              Women
            </Link>
            <Link
              to="/products?category=Men"
              className="text-coffee-900 hover:text-coffee-600 text-sm font-medium tracking-widest uppercase transition-colors"
            >
              Men
            </Link>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-6">
            <button className="text-coffee-900 hover:text-coffee-600 p-2 transition-colors">
              <Search size={20} strokeWidth={1.5} />
            </button>
            <Link
              to="/profile"
              className="hidden md:block text-coffee-900 hover:text-coffee-600 p-2 transition-colors"
            >
              <User size={20} strokeWidth={1.5} />
            </Link>
            <button
              onClick={() => setIsCartOpen(true)}
              className="text-coffee-900 hover:text-coffee-600 p-2 relative transition-colors"
            >
              <ShoppingBag size={20} strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-coffee-900 rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-cream border-t border-coffee-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link
              to="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-coffee-800 hover:bg-coffee-50"
            >
              Home
            </Link>
            <Link
              to="/products"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-coffee-800 hover:bg-coffee-50"
            >
              Shop All
            </Link>
            <Link
              to="/products?category=Women"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-coffee-800 hover:bg-coffee-50"
            >
              Women
            </Link>
            <Link
              to="/products?category=Men"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-coffee-800 hover:bg-coffee-50"
            >
              Men
            </Link>
            <Link
              to="/profile"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-coffee-800 hover:bg-coffee-50"
            >
              My Profile
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};
