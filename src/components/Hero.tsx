import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../types';

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1920&h=1080',
    carImage: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1000&h=600',
    headline: 'Performance Meets Reliability',
    text: 'Trusted automotive parts for every vehicle',
    cta: 'Explore Products'
  },
  {
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1920&h=1080',
    carImage: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1000&h=600',
    headline: 'Upgrade Your Drive',
    text: 'Premium car parts built for durability',
    cta: 'Shop Now'
  },
  {
    image: 'https://images.unsplash.com/photo-1493238555826-14050ba39fcf?auto=format&fit=crop&q=80&w=1920&h=1080',
    carImage: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=1000&h=600',
    headline: 'Genuine Automotive Parts',
    text: 'High quality spare parts for every car',
    cta: 'View Collection'
  }
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.target as HTMLImageElement;
    target.src = 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1000&h=600';
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent(prev => (prev + 1) % slides.length);
  const prev = () => setCurrent(prev => (prev - 1 + slides.length) % slides.length);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-slate-900">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0"
        >
          {/* Background Image with Overlay */}
          <div className="absolute inset-0">
            <img
              src={slides[current].image}
              alt="Background"
              onError={handleImageError}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-blue/90 via-brand-blue/60 to-transparent z-10" />
            <div className="absolute inset-0 bg-black/40 z-10" />
          </div>

          {/* Content Container */}
          <div className="absolute inset-0 z-20 flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Side: Text Content */}
              <motion.div
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="text-left"
              >
                <motion.span 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-brand-light font-bold uppercase tracking-widest mb-4 block"
                >
                  Welcome to Vicky Motors
                </motion.span>
                <h1 className="text-5xl md:text-7xl font-black text-white leading-tight mb-6 drop-shadow-2xl">
                  {slides[current].headline}
                </h1>
                <p className="text-xl text-slate-200 mb-10 leading-relaxed max-w-xl drop-shadow-lg">
                  {slides[current].text}
                </p>
                <div className="flex flex-wrap gap-4">
                  <button className="px-10 py-4 bg-brand-light text-white font-bold rounded-full hover:bg-white hover:text-brand-blue transition-all duration-300 transform hover:scale-105 shadow-xl shadow-brand-light/20">
                    {slides[current].cta}
                  </button>
                  <button className="px-10 py-4 bg-transparent border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-brand-blue transition-all duration-300 transform hover:scale-105">
                    Learn More
                  </button>
                </div>
              </motion.div>

              {/* Right Side: Floating Car Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, x: 100 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ delay: 0.6, duration: 1 }}
                className="hidden lg:block relative"
              >
                <motion.div
                  animate={{ 
                    y: [0, -20, 0],
                  }}
                  transition={{ 
                    duration: 4, 
                    repeat: Infinity, 
                    ease: "easeInOut" 
                  }}
                  className="relative z-30"
                >
                  <img
                    src={slides[current].carImage}
                    alt="Premium Car"
                    onError={handleImageError}
                    className="w-full h-auto rounded-2xl shadow-2xl border-4 border-white/10 backdrop-blur-sm"
                    referrerPolicy="no-referrer"
                  />
                  {/* Decorative elements */}
                  <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-light/30 rounded-full blur-3xl -z-10" />
                  <div className="absolute -top-6 -left-6 w-32 h-32 bg-brand-blue/30 rounded-full blur-3xl -z-10" />
                </motion.div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Controls */}
      <div className="absolute bottom-10 right-10 z-30 flex space-x-4">
        <button onClick={prev} className="p-4 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-brand-light transition-colors">
          <ChevronLeft />
        </button>
        <button onClick={next} className="p-4 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-brand-light transition-colors">
          <ChevronRight />
        </button>
      </div>

      {/* Dots */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex space-x-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={cn(
              "h-1 transition-all duration-300 rounded-full",
              current === i ? "w-12 bg-brand-light" : "w-4 bg-white/30"
            )}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
