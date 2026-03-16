import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import CategorySlider from '../components/CategorySlider';
import ProductCard from '../components/ProductCard';
import WhyChooseUs from '../components/WhyChooseUs';
import CarTypeShowcase from '../components/CarTypeShowcase';
import ServiceSlider from '../components/ServiceSlider';
import VideoBanner from '../components/VideoBanner';
import { PRODUCTS } from '../constants';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Star, Quote } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />

      {/* Category Section */}
      <CategorySlider />

      {/* Featured Products */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-brand-light font-bold uppercase tracking-widest text-sm mb-2 block">Top Picks</span>
            <h2 className="text-4xl font-black text-slate-900">Featured Car Parts</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRODUCTS.slice(0, 6).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="mt-16 text-center">
            <Link to="/products" className="inline-block px-10 py-4 border-2 border-brand-blue text-brand-blue font-bold rounded-full hover:bg-brand-blue hover:text-white transition-all duration-300">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Car Type Showcase */}
      <CarTypeShowcase />

      {/* Video Banner */}
      <VideoBanner />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Promotional Banner */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1920&h=600"
            alt="Promo"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-blue/90 mix-blend-multiply" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-black mb-6">Performance Parts Sale</h2>
            <p className="text-2xl text-slate-200 mb-10">Upgrade your ride with Up to 30% OFF on selected items.</p>
            <Link to="/products" className="inline-block px-12 py-5 bg-white text-brand-blue font-black rounded-full hover:bg-brand-light hover:text-white transition-all duration-300 shadow-2xl">
              Shop Now
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-slate-900">Customer Reviews</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Rahul Sharma', review: 'Excellent quality parts and fast delivery. Highly recommended!', rating: 5 },
              { name: 'Amit Patel', review: 'Found exactly what I needed for my vintage car. Great support.', rating: 5 },
              { name: 'Suresh Kumar', review: 'The performance brake pads are amazing. Significant improvement.', rating: 4 }
            ].map((r, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 relative">
                <Quote className="absolute top-6 right-6 text-slate-100" size={48} />
                <div className="flex mb-4">
                  {[...Array(r.rating)].map((_, i) => <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />)}
                </div>
                <p className="text-slate-600 mb-6 italic">"{r.review}"</p>
                <h4 className="font-bold text-slate-900">– {r.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Slider */}
      <ServiceSlider />

      {/* Newsletter */}
      <section className="py-24 bg-brand-blue text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-black mb-6">Stay Updated</h2>
          <p className="text-slate-300 mb-10">Subscribe to our newsletter for the latest products and exclusive offers.</p>
          <form className="flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-8 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-brand-light transition-all"
            />
            <button className="px-10 py-4 bg-brand-light text-white font-bold rounded-full hover:bg-white hover:text-brand-blue transition-all duration-300">
              Subscribe
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
