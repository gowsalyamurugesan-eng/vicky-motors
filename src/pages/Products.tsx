import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { PRODUCTS, CATEGORIES } from '../constants';
import { cn } from '../types';

const Products = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts = activeCategory === 'All'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      {/* Page Header */}
      <div className="bg-brand-blue pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-black text-white mb-4">Our Products</h1>
          <p className="text-slate-300 max-w-2xl mx-auto">Explore our extensive collection of premium car parts and accessories engineered for performance.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Filters */}
        <div className="flex overflow-x-auto no-scrollbar space-x-4 mb-12 pb-2">
          <button
            onClick={() => setActiveCategory('All')}
            className={cn(
              "px-8 py-3 rounded-full font-bold transition-all whitespace-nowrap",
              activeCategory === 'All' ? "bg-brand-blue text-white shadow-lg" : "bg-white text-slate-600 hover:bg-slate-100"
            )}
          >
            All Products
          </button>
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.name)}
              className={cn(
                "px-8 py-3 rounded-full font-bold transition-all whitespace-nowrap",
                activeCategory === cat.name ? "bg-brand-blue text-white shadow-lg" : "bg-white text-slate-600 hover:bg-slate-100"
              )}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-slate-500 text-lg">No products found in this category.</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Products;
