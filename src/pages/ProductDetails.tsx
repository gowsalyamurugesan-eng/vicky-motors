import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, ShoppingCart, Shield, Truck, RotateCcw, Plus, Minus } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../constants';
import { useCart } from '../context/CartContext';
import { motion } from 'motion/react';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const product = PRODUCTS.find(p => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
          <Link to="/products" className="text-brand-blue font-bold">Back to Products</Link>
        </div>
      </div>
    );
  }

  const relatedProducts = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/cart');
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Image Section */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="aspect-square rounded-3xl overflow-hidden bg-slate-50 border border-slate-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>

            {/* Info Section */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex flex-col"
            >
              <div className="mb-8">
                <span className="text-brand-light font-bold uppercase tracking-widest text-sm mb-2 block">{product.category}</span>
                <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">{product.name}</h1>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={18} className={i < product.rating ? "text-yellow-400 fill-yellow-400" : "text-slate-200"} />
                    ))}
                  </div>
                  <span className="text-slate-400 text-sm">(124 Customer Reviews)</span>
                </div>
              </div>

              <div className="mb-10">
                <span className="text-4xl font-black text-slate-900">₹{product.price.toLocaleString()}</span>
                <p className="mt-6 text-slate-600 leading-relaxed text-lg">
                  {product.description}
                </p>
              </div>

              {/* Specs */}
              <div className="grid grid-cols-2 gap-4 mb-10">
                {product.specs.map((spec, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <span className="text-xs text-slate-400 block mb-1 uppercase tracking-wider">{spec.label}</span>
                    <span className="font-bold text-slate-900">{spec.value}</span>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="space-y-6 mb-12">
                <div className="flex items-center space-x-6">
                  <div className="flex items-center border border-slate-200 rounded-full p-1 bg-slate-50">
                    <button
                      onClick={() => setQuantity(q => Math.max(1, q - 1))}
                      className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white transition-colors"
                    >
                      <Minus size={18} />
                    </button>
                    <span className="w-12 text-center font-bold text-slate-900">{quantity}</span>
                    <button
                      onClick={() => setQuantity(q => q + 1)}
                      className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white transition-colors"
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 flex items-center justify-center space-x-3 px-8 py-4 bg-slate-900 text-white font-bold rounded-full hover:bg-brand-blue transition-all duration-300"
                  >
                    <ShoppingCart size={20} />
                    <span>Add to Cart</span>
                  </button>
                </div>
                <button
                  onClick={handleBuyNow}
                  className="w-full py-4 bg-brand-light text-white font-black rounded-full hover:bg-brand-blue transition-all duration-300 shadow-xl shadow-brand-light/20"
                >
                  Buy Now
                </button>
              </div>

              {/* Features */}
              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-slate-100">
                <div className="flex flex-col items-center text-center">
                  <Shield size={24} className="text-brand-light mb-2" />
                  <span className="text-[10px] font-bold uppercase tracking-tighter text-slate-400">Genuine Parts</span>
                </div>
                <div className="flex flex-col items-center text-center">
                  <Truck size={24} className="text-brand-light mb-2" />
                  <span className="text-[10px] font-bold uppercase tracking-tighter text-slate-400">Fast Delivery</span>
                </div>
                <div className="flex flex-col items-center text-center">
                  <RotateCcw size={24} className="text-brand-light mb-2" />
                  <span className="text-[10px] font-bold uppercase tracking-tighter text-slate-400">Easy Returns</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mt-32">
              <h2 className="text-3xl font-black text-slate-900 mb-12">Related Products</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {relatedProducts.map(p => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProductDetails;
