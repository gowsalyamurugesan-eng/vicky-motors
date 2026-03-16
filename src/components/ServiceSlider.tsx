import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, CheckCircle2, ArrowRight } from 'lucide-react';

const SLIDES = [
  {
    id: 1,
    title: "Maximize Your Car's Lifespan With Proper Maintenance",
    description: "Regular maintenance and timely repairs prevent small problems from escalating into costly repairs.",
    bullets: [
      "Simple steps for effective car maintenance",
      "1.6k+ vehicles serviced",
      "10+ years of automotive experience"
    ],
    buttonText: "View Details",
    image: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&q=80&w=1000",
    alt: "Car washing and detailing service"
  },
  {
    id: 2,
    title: "Professional Vehicle Inspection",
    description: "Our expert technicians perform detailed diagnostics to ensure your car runs safely and efficiently.",
    bullets: [
      "Advanced diagnostic tools",
      "Certified mechanics",
      "Accurate inspection reports"
    ],
    buttonText: "Learn More",
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=1000",
    alt: "Car inspection service"
  },
  {
    id: 3,
    title: "Expert Brake Repair Services",
    description: "Ensure maximum safety with our reliable brake system inspection and repair services.",
    bullets: [
      "Brake pad replacement",
      "Brake fluid inspection",
      "Safety performance checks"
    ],
    buttonText: "Book Service",
    image: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&q=80&w=1000",
    alt: "Brake repair service"
  },
  {
    id: 4,
    title: "Complete Engine Care",
    description: "Professional engine maintenance services designed to keep your vehicle performing at its best.",
    bullets: [
      "Engine oil replacement",
      "Cooling system check",
      "Performance optimization"
    ],
    buttonText: "Explore Services",
    image: "https://images.unsplash.com/photo-1486006920555-c77dcf18193c?auto=format&fit=crop&q=80&w=1000",
    alt: "Mechanic working on engine"
  }
];

const ServiceSlider = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  return (
    <section className="py-24 bg-slate-950 text-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4">Car Care & Maintenance</h2>
          <p className="text-slate-400 text-lg">Keep your vehicle running smoothly with expert automotive care.</p>
        </div>

        <div className="relative min-h-[600px] md:min-h-[500px]">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={current}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.4 }
              }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            >
              {/* Left Side: Content */}
              <div className="order-2 lg:order-1">
                <motion.h3 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-3xl md:text-4xl font-black mb-6 leading-tight"
                >
                  {SLIDES[current].title}
                </motion.h3>
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-slate-400 text-lg mb-8"
                >
                  {SLIDES[current].description}
                </motion.p>
                
                <motion.ul 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="space-y-4 mb-10"
                >
                  {SLIDES[current].bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-center space-x-3">
                      <CheckCircle2 className="text-orange-500 shrink-0" size={20} />
                      <span className="text-slate-200">{bullet}</span>
                    </li>
                  ))}
                </motion.ul>

                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-4 bg-orange-500 text-white font-black rounded-full hover:bg-orange-600 transition-all flex items-center space-x-2 shadow-lg shadow-orange-500/20"
                >
                  <span>{SLIDES[current].buttonText}</span>
                  <ArrowRight size={20} />
                </motion.button>
              </div>

              {/* Right Side: Image */}
              <div className="order-1 lg:order-2">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ duration: 0.6 }}
                  className="relative group"
                >
                  <div className="absolute -inset-4 bg-orange-500/10 rounded-[2.5rem] blur-2xl group-hover:bg-orange-500/20 transition-all duration-500" />
                  <img
                    src={SLIDES[current].image}
                    alt={SLIDES[current].alt}
                    className="w-full h-[300px] md:h-[450px] object-cover rounded-[2rem] shadow-2xl relative z-10 border border-white/10"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <div className="absolute bottom-0 left-0 lg:left-0 flex space-x-4 z-20 mt-8 lg:mt-0">
            <button
              onClick={prevSlide}
              className="p-4 rounded-full bg-white/5 hover:bg-orange-500 transition-all border border-white/10 hover:border-orange-500 group"
            >
              <ChevronLeft size={24} className="group-hover:text-white" />
            </button>
            <button
              onClick={nextSlide}
              className="p-4 rounded-full bg-white/5 hover:bg-orange-500 transition-all border border-white/10 hover:border-orange-500 group"
            >
              <ChevronRight size={24} className="group-hover:text-white" />
            </button>
          </div>

          {/* Slide Indicators */}
          <div className="absolute bottom-4 right-0 flex space-x-2 z-20">
            {SLIDES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setDirection(idx > current ? 1 : -1);
                  setCurrent(idx);
                }}
                className={`h-1.5 transition-all duration-300 rounded-full ${
                  current === idx ? "w-8 bg-orange-500" : "w-4 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceSlider;
