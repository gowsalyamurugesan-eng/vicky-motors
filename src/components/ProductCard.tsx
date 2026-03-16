import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';
import { motion } from 'motion/react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.target as HTMLImageElement;
    target.src = 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=600&h=600'; // Fallback to a generic premium car part image
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-500"
    >
      <Link to={`/product/${product.id}`} className="block relative aspect-square overflow-hidden bg-slate-50">
        <img
          src={product.image}
          alt={product.name}
          onError={handleImageError}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center space-x-1 shadow-sm">
          <Star size={12} className="text-yellow-400 fill-yellow-400" />
          <span className="text-[10px] font-bold text-slate-700">{product.rating}.0</span>
        </div>
      </Link>

      <div className="p-5">
        <Link to={`/product/${product.id}`} className="block mb-1">
          <span className="text-xs font-semibold text-brand-light uppercase tracking-wider">{product.category}</span>
          <h3 className="text-lg font-bold text-slate-900 line-clamp-1 group-hover:text-brand-blue transition-colors">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center justify-between mt-4">
          <span className="text-xl font-black text-slate-900">₹{product.price.toLocaleString()}</span>
          <div className="flex space-x-2">
            <button
              onClick={(e) => {
                e.preventDefault();
                addToCart(product);
              }}
              className="p-2 bg-slate-100 text-slate-700 rounded-xl hover:bg-brand-blue hover:text-white transition-all duration-300"
            >
              <ShoppingCart size={18} />
            </button>
            <Link
              to={`/product/${product.id}`}
              className="px-4 py-2 bg-brand-blue text-white text-sm font-bold rounded-xl hover:bg-brand-light transition-colors"
            >
              Buy Now
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
