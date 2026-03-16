import React from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Contact = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-brand-blue px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black text-white mb-6"
          >
            Contact Us
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-200 max-w-2xl mx-auto"
          >
            Have questions about our products or need assistance? We're here to help you get back on the road.
          </motion.p>
        </div>
      </section>

      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-black text-slate-900 mb-8">Get In Touch</h2>
            <div className="space-y-8">
              <div className="flex items-start space-x-6">
                <div className="p-4 bg-slate-100 rounded-2xl text-brand-blue">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">Our Location</h3>
                  <p className="text-slate-600">Vicky Motors, Automotive Hub, New Delhi, India</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-6">
                <div className="p-4 bg-slate-100 rounded-2xl text-brand-blue">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">Phone Number</h3>
                  <p className="text-slate-600">+91 9876543210</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-6">
                <div className="p-4 bg-slate-100 rounded-2xl text-brand-blue">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">Email Address</h3>
                  <p className="text-slate-600">support@vickymotors.com</p>
                </div>
              </div>
            </div>

            <div className="mt-12 p-8 bg-brand-blue/5 rounded-3xl border border-brand-blue/10">
              <h3 className="text-xl font-bold text-brand-blue mb-4">Business Hours</h3>
              <ul className="space-y-2 text-slate-700">
                <li className="flex justify-between"><span>Monday - Friday:</span> <span className="font-semibold">9:00 AM - 8:00 PM</span></li>
                <li className="flex justify-between"><span>Saturday:</span> <span className="font-semibold">10:00 AM - 6:00 PM</span></li>
                <li className="flex justify-between"><span>Sunday:</span> <span className="font-semibold text-brand-light">Closed</span></li>
              </ul>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl border border-slate-100"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-blue transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-blue transition-all"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Phone Number</label>
                <input 
                  type="tel" 
                  placeholder="+91 98765 43210"
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-blue transition-all"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Your Message</label>
                <textarea 
                  rows={5}
                  placeholder="How can we help you?"
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-blue transition-all resize-none"
                ></textarea>
              </div>
              
              <button className="w-full py-5 bg-brand-blue text-white font-black rounded-2xl hover:bg-brand-light transition-all transform hover:scale-[1.02] shadow-xl flex items-center justify-center space-x-2">
                <span>Send Message</span>
                <Send size={20} />
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[400px] w-full bg-slate-200 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin size={48} className="text-brand-blue mx-auto mb-4 animate-bounce" />
            <p className="text-slate-600 font-bold">Google Maps Placeholder</p>
            <p className="text-slate-400 text-sm">Vicky Motors, New Delhi, India</p>
          </div>
        </div>
        {/* In a real app, you'd use an iframe or a map library here */}
        <div className="absolute inset-0 bg-brand-blue/5 pointer-events-none" />
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
