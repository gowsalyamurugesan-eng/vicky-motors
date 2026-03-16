import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';
import { motion } from 'motion/react';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center p-4">
          <div className="text-center max-w-md">
            <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-8">
              <ShoppingBag size={48} className="text-slate-300" />
            </div>
            <h2 className="text-3xl font-black text-slate-900 mb-4">Your cart is empty</h2>
            <p className="text-slate-500 mb-10 leading-relaxed">Looks like you haven't added any premium parts to your cart yet. Start exploring our collection!</p>
            <Link to="/products" className="inline-block px-10 py-4 bg-brand-blue text-white font-bold rounded-full hover:bg-brand-light transition-all shadow-xl shadow-brand-blue/20">
              Start Shopping
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-black text-slate-900 mb-12">Shopping Cart ({totalItems})</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Items List */}
            <div className="lg:col-span-2 space-y-6">
              {cart.map((item) => (
                <motion.div
                  layout
                  key={item.id}
                  className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col sm:flex-row items-center gap-6"
                >
                  <div className="w-32 h-32 rounded-2xl overflow-hidden bg-slate-50 shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>

                  <div className="flex-1 min-w-0 text-center sm:text-left">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-brand-light mb-1 block">
                      {item.category}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 mb-2 truncate">{item.name}</h3>
                    <p className="text-lg font-black text-slate-900">₹{item.price.toLocaleString()}</p>
                  </div>

                  <div className="flex items-center space-x-6">
                    <div className="flex items-center border border-slate-100 rounded-full p-1 bg-slate-50">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-10 text-center font-bold text-slate-900">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-3 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </motion.div>
              ))}

              <Link to="/products" className="inline-flex items-center space-x-2 text-brand-blue font-bold hover:text-brand-light transition-colors py-4">
                <ArrowLeft size={18} />
                <span>Continue Shopping</span>
              </Link>
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 sticky top-32">
                <h2 className="text-2xl font-black text-slate-900 mb-8 pb-4 border-b border-slate-100">Order Summary</h2>

                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-slate-500">
                    <span>Subtotal</span>
                    <span className="font-bold text-slate-900">₹{totalPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>Shipping</span>
                    <span className="text-emerald-600 font-bold uppercase text-xs">Free</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>Tax (GST)</span>
                    <span className="font-bold text-slate-900">₹0</span>
                  </div>
                </div>

                <div className="flex justify-between items-end mb-10 pt-4 border-t border-slate-100">
                  <span className="text-lg font-bold text-slate-900">Total Amount</span>
                  <span className="text-3xl font-black text-brand-blue">₹{totalPrice.toLocaleString()}</span>
                </div>

                <button
                  onClick={() => navigate('/checkout')}
                  className="w-full py-5 bg-brand-blue text-white font-black rounded-full hover:bg-brand-light transition-all duration-300 shadow-xl shadow-brand-blue/20"
                >
                  Proceed to Checkout
                </button>

                <div className="mt-8 flex items-center justify-center space-x-4 grayscale opacity-50">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/UPI-Logo-vector.svg/1200px-UPI-Logo-vector.svg.png" alt="UPI" className="h-4" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/2560px-Visa_Inc._logo.svg.png" alt="Visa" className="h-4" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1280px-Mastercard-logo.svg.png" alt="Mastercard" className="h-4" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Cart;
