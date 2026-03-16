import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../constants';

const CategorySlider = () => {
  return (
    <section className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex items-end justify-between">
          <div>
            <span className="text-brand-light font-bold uppercase tracking-widest text-sm mb-2 block">Our Collections</span>
            <h2 className="text-4xl font-black text-slate-900">Shop By Category</h2>
          </div>
          <Link to="/products" className="text-brand-blue font-bold hover:text-brand-light transition-colors">
            View All Categories →
          </Link>
        </div>
      </div>

      <div className="relative">
        <div className="flex overflow-x-auto no-scrollbar px-4 sm:px-6 lg:px-8 space-x-8 pb-8">
          {CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="flex-shrink-0 group"
            >
              <Link to="/products" className="flex flex-col items-center">
                <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-full overflow-hidden border-4 border-white shadow-lg group-hover:border-brand-light transition-all duration-500 relative">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-brand-blue/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <h3 className="mt-6 text-lg font-bold text-slate-800 group-hover:text-brand-light transition-colors">
                  {cat.name}
                </h3>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySlider;
