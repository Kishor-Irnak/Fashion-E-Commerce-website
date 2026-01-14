import React, { useEffect } from "react";
import { HashRouter, Routes, Route, useLocation } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { Navbar } from "./components/Navbar";
import { CartDrawer } from "./components/CartDrawer";
import { Home } from "./pages/Home";
import { ProductListing } from "./pages/ProductListing";
import { ProductDetail } from "./pages/ProductDetail";
import { Checkout } from "./pages/Checkout";
import { Profile } from "./pages/Profile";
import { Admin } from "./pages/Admin";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/admin");

  return (
    <div className="min-h-screen bg-cream flex flex-col font-sans text-coffee-900">
      {!isAdmin && <Navbar />}
      {!isAdmin && <CartDrawer />}

      {isAdmin && (
        <div className="bg-coffee-900 text-white p-4 flex justify-between items-center sticky top-0 z-50">
          <span className="font-serif font-bold text-xl">
            FashionVerse Admin
          </span>
          <a href="/#/" className="text-sm hover:underline">
            Back to Store
          </a>
        </div>
      )}

      <main className="flex-grow">{children}</main>

      {!isAdmin && (
        <footer className="bg-coffee-900 text-coffee-100 py-16 md:py-24 mt-auto">
          <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-24">
            <div>
              <h3 className="font-serif text-2xl font-bold text-white mb-6 tracking-tight">
                FashionVerse
              </h3>
              <p className="text-sm text-coffee-200 leading-relaxed font-light max-w-xs">
                Redefining modern luxury through minimalist design, sustainable
                practices, and timeless aesthetics.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-xs">
                Shop
              </h4>
              <ul className="space-y-4 text-sm font-light">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    New Arrivals
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Women
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Men
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Accessories
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-xs">
                Support
              </h4>
              <ul className="space-y-4 text-sm font-light">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    FAQs
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Shipping & Returns
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-xs">
                Newsletter
              </h4>
              <p className="text-sm text-coffee-200 mb-4 font-light">
                Subscribe to receive updates, access to exclusive deals, and
                more.
              </p>
              <div className="flex border-b border-white/20 pb-2">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="bg-transparent border-none text-white text-sm px-0 py-2 w-full focus:ring-0 placeholder-coffee-400 outline-none"
                />
                <button className="text-white text-xs font-bold uppercase tracking-widest hover:text-coffee-200 transition-colors">
                  Join
                </button>
              </div>
            </div>
          </div>
          <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-12 mt-16 pt-8 border-t border-white/10 text-xs text-center md:text-left text-coffee-400 font-light tracking-wide">
            © 2025 FashionVerse. All rights reserved.
          </div>
        </footer>
      )}
    </div>
  );
};

function App() {
  return (
    <CartProvider>
      <HashRouter>
        <ScrollToTop />
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<ProductListing />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </Layout>
      </HashRouter>
    </CartProvider>
  );
}

export default App;
