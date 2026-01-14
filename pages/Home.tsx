import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "../components/Button";
import { CATEGORIES, PRODUCTS } from "../constants";

export const Home: React.FC = () => {
  const featuredProducts = PRODUCTS.filter((p) => p.isFeatured).slice(0, 4);

  return (
    <div className="bg-cream text-coffee-900 pb-32">
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop"
            alt="Fashion Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>
        <div className="absolute inset-0 flex flex-col justify-end items-center pb-20 sm:pb-32 px-4 text-center">
          <h1 className="text-5xl md:text-8xl font-serif font-medium text-white tracking-tight mb-6">
            Refined Living
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-lg mb-8 font-light tracking-wide">
            The new seasonal collection.
            <br className="hidden md:block" />
            Minimalist designs for the modern individual.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/products">
              <Button variant="white" size="lg" className="min-w-[180px]">
                Shop Collection
              </Button>
            </Link>
            <Link to="/products?category=Women">
              <Button
                variant="outline-white"
                size="lg"
                className="min-w-[180px]"
              >
                Explore
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Categories - Editorial Style */}
      <section className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-12 py-24 sm:py-32">
        <div className="flex justify-between items-baseline mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-serif font-medium tracking-tight">
            Collections
          </h2>
          <Link
            to="/products"
            className="group flex items-center text-sm font-bold tracking-widest uppercase hover:text-coffee-600 transition-colors"
          >
            View All{" "}
            <ArrowRight
              size={16}
              className="ml-2 transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-y-12 gap-x-8">
          {CATEGORIES.map((cat) => (
            <Link
              to={`/products?category=${cat.name}`}
              key={cat.id}
              className="group block"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 mb-6">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <h3 className="text-xl font-serif font-medium group-hover:underline decoration-1 underline-offset-4">
                {cat.name}
              </h3>
              <p className="text-sm text-coffee-500 mt-2 font-light">
                {cat.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products - Minimal */}
      <section className="bg-white py-24 sm:py-32">
        <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-xl mb-16">
            <h2 className="text-3xl sm:text-4xl font-serif font-medium tracking-tight mb-4">
              New In
            </h2>
            <p className="text-coffee-500 font-light">
              Curated essentials for the season ahead.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-8">
            {featuredProducts.map((product) => (
              <Link
                to={`/products/${product.id}`}
                key={product.id}
                className="group block"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-gray-50 mb-4">
                  <img
                    src={product.images[0]}
                    alt={product.title}
                    className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  {product.tags.includes("new") && (
                    <div className="absolute top-4 left-4">
                      <span className="bg-white/90 backdrop-blur-sm text-coffee-900 text-[10px] font-bold px-2 py-1 tracking-widest uppercase">
                        New
                      </span>
                    </div>
                  )}
                  {/* Quick Add Button could go here on hover */}
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-base font-medium text-coffee-900 group-hover:text-coffee-600 transition-colors">
                      {product.title}
                    </h3>
                    <p className="text-sm text-coffee-500 mt-1 capitalize">
                      {product.category}
                    </p>
                  </div>
                  <p className="text-base font-medium text-coffee-900">
                    ₹{product.price.toLocaleString()}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Banner - Full Width */}
      <section className="relative w-full h-[80vh] overflow-hidden flex items-center">
        <img
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop"
          className="absolute inset-0 w-full h-full object-cover"
          alt="Winter Collection"
        />
        <div className="absolute inset-0 bg-black/20" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex justify-end">
          <div className="max-w-md text-white text-right">
            <p className="text-sm font-bold tracking-widest uppercase mb-4 opacity-90">
              Winter 2024
            </p>
            <h2 className="text-5xl sm:text-6xl font-serif font-medium mb-8 leading-tight">
              The Winter
              <br />
              Edit
            </h2>
            <p className="text-lg opacity-90 mb-10 font-light leading-relaxed">
              Layered essentials crafted from premium sustainable wools.
              Designed for warmth, style, and longevity.
            </p>
            <Button variant="white" size="lg">
              Shop The Edit
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};
