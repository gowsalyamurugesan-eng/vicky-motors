import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="text-2xl font-black tracking-tighter">
              VICKY <span className="text-brand-light">MOTORS</span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Vicky Motors is a trusted destination for high quality automotive parts. We provide premium performance and genuine spare parts for car enthusiasts and professionals across India.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-light transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-light transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-light transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-light transition-colors">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/products" className="hover:text-white transition-colors">Products</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><Link to="/cart" className="hover:text-white transition-colors">My Cart</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-lg font-bold mb-6">Categories</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><Link to="/products" className="hover:text-white transition-colors">Engine Parts</Link></li>
              <li><Link to="/products" className="hover:text-white transition-colors">Brake System</Link></li>
              <li><Link to="/products" className="hover:text-white transition-colors">Suspension</Link></li>
              <li><Link to="/products" className="hover:text-white transition-colors">Car Lights</Link></li>
              <li><Link to="/products" className="hover:text-white transition-colors">Performance Parts</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6">Contact Info</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-brand-light shrink-0" />
                <span>Vicky Motors, Automotive Hub, India</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-brand-light shrink-0" />
                <span>+91 9876543210</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-brand-light shrink-0" />
                <span>support@vickymotors.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 text-center text-slate-500 text-xs">
          <p>© {new Date().getFullYear()} Vicky Motors. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
