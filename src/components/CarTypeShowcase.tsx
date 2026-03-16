import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const CAR_TYPES = [
  {
    name: 'Compact',
    image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=800&h=1000',
    count: '120 Parts'
  },
  {
    name: 'SUV',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800&h=1000',
    count: '200 Parts'
  },
  {
    name: 'Sedan',
    image: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&q=80&w=800&h=1000',
    count: '150 Parts'
  },
  {
    name: 'Convertible',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800&h=1000',
    count: '80 Parts'
  },
  {
    name: 'Hatchback',
    image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&q=80&w=800&h=1000',
    count: '90 Parts'
  },
  {
    name: 'Luxury',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800&h=1000',
    count: '60 Parts'
  }
];

const CarTypeShowcase = () => {
  return (
    <section className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-xl">
            <span className="text-brand-light font-bold uppercase tracking-widest text-sm mb-2 block">Categories</span>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">Browse By Car Type</h2>
            <p className="text-slate-600 text-lg">Explore automotive parts based on different car body types.</p>
          </div>
          <Link 
            to="/products" 
            className="inline-flex items-center space-x-2 text-brand-blue font-bold hover:text-brand-light transition-colors group"
          >
            <span>View All Categories</span>
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="flex overflow-x-auto pb-8 gap-6 scrollbar-hide snap-x snap-mandatory">
          {CAR_TYPES.map((type, index) => (
            <motion.div
              key={type.name}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="min-w-full sm:min-w-[300px] md:min-w-[350px] aspect-[3/4] rounded-3xl overflow-hidden relative group snap-center cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500"
            >
              <img 
                src={type.image} 
                alt={type.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <h3 className="text-3xl font-black text-white mb-2 transform group-hover:-translate-y-1 transition-transform duration-500">
                  {type.name}
                </h3>
                <p className="text-slate-300 font-medium transform group-hover:-translate-y-1 transition-transform duration-500 delay-75">
                  {type.count}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CarTypeShowcase;
