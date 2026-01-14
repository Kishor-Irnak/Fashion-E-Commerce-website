import React, { useState, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Filter, ChevronDown, SlidersHorizontal } from "lucide-react";
import { PRODUCTS } from "../constants";
import { Button } from "../components/Button";

export const ProductListing: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");

  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    categoryParam
  );
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 50000]);
  const [showFilters, setShowFilters] = useState(false);
  const [sortOrder, setSortOrder] = useState("featured");

  // Sync state if URL param changes
  React.useEffect(() => {
    setSelectedCategory(categoryParam);
  }, [categoryParam]);

  const filteredProducts = useMemo(() => {
    let result = PRODUCTS;

    if (selectedCategory) {
      result = result.filter((p) => p.category === selectedCategory);
    }

    result = result.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    if (sortOrder === "price-low-high") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortOrder === "price-high-low") {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }, [selectedCategory, priceRange, sortOrder]);

  return (
    <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-12 py-16">
      <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-16 gap-4 border-b border-coffee-100 pb-8">
        <div>
          <h1 className="text-4xl sm:text-5xl font-serif font-medium text-coffee-900 tracking-tight">
            {selectedCategory ? selectedCategory : "All Collections"}
          </h1>
          <p className="text-coffee-500 mt-3 font-light tracking-wide">
            {filteredProducts.length} Products
          </p>
        </div>

        <div className="flex items-center space-x-6">
          <button
            className="md:hidden flex items-center space-x-2 text-coffee-900 uppercase text-xs font-bold tracking-widest"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter size={16} />
            <span>Filter</span>
          </button>

          <div className="relative group">
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="appearance-none bg-transparent border-none py-2 pr-8 text-sm font-medium uppercase tracking-widest focus:outline-none cursor-pointer text-coffee-900 hover:text-coffee-600 transition-colors"
            >
              <option value="featured">Featured</option>
              <option value="price-low-high">Price: Low to High</option>
              <option value="price-high-low">Price: High to Low</option>
              <option value="newest">Newest Arrivals</option>
            </select>
            <ChevronDown
              className="absolute right-0 top-1/2 transform -translate-y-1/2 text-coffee-900 pointer-events-none"
              size={14}
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-12 lg:gap-20">
        {/* Filters Sidebar */}
        <aside
          className={`w-full md:w-64 flex-shrink-0 ${
            showFilters ? "block" : "hidden md:block"
          }`}
        >
          <div className="sticky top-32 space-y-12">
            {/* Categories */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-coffee-900 mb-6">
                Collections
              </h3>
              <ul className="space-y-4 text-sm">
                <li>
                  <button
                    onClick={() => {
                      setSelectedCategory(null);
                      setSearchParams({});
                    }}
                    className={`hover:text-coffee-600 transition-colors text-left w-full ${
                      !selectedCategory
                        ? "font-medium text-coffee-900 underline underline-offset-4"
                        : "text-coffee-500"
                    }`}
                  >
                    View All
                  </button>
                </li>
                {["Women", "Men", "Accessories"].map((cat) => (
                  <li key={cat}>
                    <button
                      onClick={() => {
                        setSelectedCategory(cat);
                        setSearchParams({ category: cat });
                      }}
                      className={`hover:text-coffee-600 transition-colors text-left w-full ${
                        selectedCategory === cat
                          ? "font-medium text-coffee-900 underline underline-offset-4"
                          : "text-coffee-500"
                      }`}
                    >
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Price */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-coffee-900 mb-6">
                Price Range
              </h3>
              <div className="flex items-center space-x-4 mb-6">
                <input
                  type="number"
                  value={priceRange[0]}
                  onChange={(e) =>
                    setPriceRange([Number(e.target.value), priceRange[1]])
                  }
                  className="w-24 px-2 py-2 border-b border-coffee-200 bg-transparent text-sm focus:border-coffee-900 outline-none transition-colors"
                  min="0"
                />
                <span className="text-coffee-300 font-light">—</span>
                <input
                  type="number"
                  value={priceRange[1]}
                  onChange={(e) =>
                    setPriceRange([priceRange[0], Number(e.target.value)])
                  }
                  className="w-24 px-2 py-2 border-b border-coffee-200 bg-transparent text-sm focus:border-coffee-900 outline-none transition-colors"
                  max="50000"
                />
              </div>
            </div>

            <button
              onClick={() => {
                setSelectedCategory(null);
                setPriceRange([0, 50000]);
                setSearchParams({});
              }}
              className="text-xs font-bold uppercase tracking-widest text-coffee-400 hover:text-coffee-900 transition-colors border-b border-transparent hover:border-coffee-900 pb-0.5"
            >
              Reset Filters
            </button>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-32">
              <SlidersHorizontal
                size={40}
                strokeWidth={1}
                className="mx-auto text-coffee-300 mb-6"
              />
              <h3 className="text-xl font-serif font-medium text-coffee-900 mb-2">
                No products found
              </h3>
              <p className="text-coffee-500 font-light">
                Try adjusting your filters.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {filteredProducts.map((product) => (
                <Link
                  to={`/products/${product.id}`}
                  key={product.id}
                  className="group flex flex-col h-full"
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 mb-6">
                    <img
                      src={product.images[0]}
                      alt={product.title}
                      className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    {!product.inStock && (
                      <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] flex items-center justify-center">
                        <span className="bg-coffee-900 text-white px-4 py-2 text-xs font-bold tracking-widest uppercase">
                          Out Of Stock
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-base font-medium text-coffee-900 group-hover:text-coffee-600 transition-colors">
                        {product.title}
                      </h3>
                      <p className="text-sm text-coffee-500 mt-1 capitalize font-light">
                        {product.category}
                      </p>
                    </div>
                    <div className="text-base font-medium text-coffee-900 ml-4">
                      ₹{product.price.toLocaleString()}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
