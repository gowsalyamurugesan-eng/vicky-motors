import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, X, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const VideoBanner = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const videoUrl = "https://assets.mixkit.co/videos/preview/mixkit-fast-sports-car-driving-on-a-highway-at-night-21142-large.mp4";

  return (
    <section className="relative w-full overflow-hidden bg-slate-950">
      {/* Video Container */}
      <div className="relative h-[600px] md:h-[700px] w-full flex flex-col md:block">
        <div className="relative h-full w-full overflow-hidden">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover scale-105"
          >
            <source src={videoUrl} type="video/mp4" />
          </video>

          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-brand-blue/80 via-brand-blue/40 to-transparent opacity-90" />
          
          {/* Center Play Button Icon */}
          <div className="absolute inset-0 flex items-center justify-center z-10">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsModalOpen(true)}
              className="w-20 h-20 md:w-24 md:h-24 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center group transition-all hover:bg-white/20"
            >
              <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-full flex items-center justify-center shadow-2xl group-hover:shadow-brand-light/50 transition-all">
                <Play className="text-brand-blue fill-brand-blue ml-1" size={32} />
              </div>
            </motion.button>
          </div>

          {/* Desktop Content Overlay */}
          <div className="hidden md:flex absolute inset-0 items-center z-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className="max-w-2xl">
                <motion.span
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  className="inline-block text-brand-light font-bold uppercase tracking-[0.3em] text-sm mb-4"
                >
                  Automotive Performance
                </motion.span>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-5xl lg:text-7xl font-black text-white mb-6 leading-tight"
                >
                  Upgrade Your Drive With Premium Parts
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-slate-200 text-lg mb-10 max-w-lg leading-relaxed"
                >
                  Discover high-performance automotive parts designed for reliability, durability, and superior driving experience.
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <Link
                    to="/products"
                    className="inline-flex items-center space-x-3 px-10 py-5 bg-brand-blue text-white font-black rounded-full hover:bg-brand-light transition-all duration-300 shadow-2xl shadow-brand-blue/40 group"
                  >
                    <span>Explore Products</span>
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Content (Below Video) */}
        <div className="md:hidden bg-slate-950 p-8">
          <span className="inline-block text-brand-light font-bold uppercase tracking-[0.2em] text-xs mb-3">
            Automotive Performance
          </span>
          <h2 className="text-3xl font-black text-white mb-4 leading-tight">
            Upgrade Your Drive With Premium Parts
          </h2>
          <p className="text-slate-400 text-base mb-8 leading-relaxed">
            Discover high-performance automotive parts designed for reliability, durability, and superior driving experience.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center justify-center space-x-3 w-full py-5 bg-brand-blue text-white font-black rounded-full hover:bg-brand-light transition-all shadow-xl"
          >
            <span>Explore Products</span>
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>

      {/* Fullscreen Modal Player */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-12"
          >
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors z-[110]"
            >
              <X size={40} />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-6xl aspect-video rounded-3xl overflow-hidden shadow-2xl border border-white/10"
            >
              <video
                autoPlay
                controls
                className="w-full h-full object-cover"
              >
                <source src={videoUrl} type="video/mp4" />
              </video>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default VideoBanner;
