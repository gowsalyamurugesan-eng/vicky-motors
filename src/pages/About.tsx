import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Truck, Tag, Users, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const About = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Banner */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-brand-blue">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=1920" 
            alt="Automotive Background" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-blue/50 to-brand-blue" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black text-white mb-6"
          >
            About Vicky Motors
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-200 max-w-3xl mx-auto leading-relaxed"
          >
            Vicky Motors is a trusted destination for premium automotive parts. We provide high quality spare parts and performance components designed for reliability, durability, and performance.
          </motion.p>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-6">
              Driving Excellence Through Quality Parts
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Founded with a passion for automotive excellence, Vicky Motors has grown into a leading supplier of genuine car parts in India. We understand that your vehicle is more than just a machine; it's an essential part of your daily life and a reflection of your personality.
            </p>
            <p className="text-lg text-slate-600 mb-10 leading-relaxed">
              Our mission is to empower car owners and enthusiasts with the best components available in the market, ensuring every drive is safe, smooth, and powerful.
            </p>
            <Link 
              to="/products"
              className="inline-flex items-center px-8 py-4 bg-brand-blue text-white font-bold rounded-full hover:bg-brand-light transition-all transform hover:scale-105 shadow-lg"
            >
              Explore Products <ArrowRight className="ml-2" size={20} />
            </Link>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img 
              src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1000" 
              alt="Premium Car" 
              className="rounded-3xl shadow-2xl"
            />
            <div className="absolute -bottom-10 -left-10 bg-brand-light p-8 rounded-3xl shadow-xl hidden md:block">
              <span className="text-4xl font-black text-white block">10+</span>
              <span className="text-white font-medium">Years of Trust</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-slate-50 px-4">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">Why Choose Us</h2>
          <div className="w-24 h-2 bg-brand-light mx-auto rounded-full" />
        </div>
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: <ShieldCheck className="text-brand-light" size={40} />, title: "Genuine Automotive Parts", desc: "100% authentic components from top manufacturers." },
            { icon: <Truck className="text-brand-light" size={40} />, title: "Fast Shipping Across India", desc: "Quick and reliable delivery to your doorstep." },
            { icon: <Tag className="text-brand-light" size={40} />, title: "Affordable Prices", desc: "Premium quality parts at competitive market rates." },
            { icon: <Users className="text-brand-light" size={40} />, title: "Trusted by Car Enthusiasts", desc: "A community of thousands of satisfied customers." }
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-slate-100"
            >
              <div className="mb-6">{feature.icon}</div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{feature.title}</h3>
              <p className="text-slate-600">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
