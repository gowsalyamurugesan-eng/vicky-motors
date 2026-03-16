import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle, Package, ArrowRight, ShoppingBag, List } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { motion } from 'motion/react';

const OrderSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const orderData = location.state;

  // Redirect if no order data is present
  React.useEffect(() => {
    if (!orderData) {
      navigate('/');
    }
  }, [orderData, navigate]);

  if (!orderData) return null;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />

      <main className="flex-1 flex items-center justify-center pt-32 pb-24 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl w-full bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100 text-center"
        >
          <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle size={48} />
          </div>

          <h1 className="text-4xl font-black text-slate-900 mb-2">Order Successful 🎉</h1>
          <h2 className="text-2xl font-bold text-brand-blue mb-4">Thank you for your purchase!</h2>
          <p className="text-slate-500 mb-10 text-lg leading-relaxed">
            Your order has been placed successfully. Our team will contact you shortly for order confirmation and delivery updates.
          </p>

          <div className="bg-slate-50 rounded-3xl p-8 mb-10 text-left space-y-4 border border-slate-100">
            <div className="flex justify-between items-center pb-4 border-b border-slate-200">
              <span className="text-slate-400 font-bold uppercase tracking-widest text-xs">Order ID</span>
              <span className="font-black text-slate-900">{orderData.orderId}</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-slate-200">
              <span className="text-slate-400 font-bold uppercase tracking-widest text-xs">Customer Name</span>
              <span className="font-bold text-slate-900">{orderData.customerName}</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-slate-200">
              <span className="text-slate-400 font-bold uppercase tracking-widest text-xs">Total Amount</span>
              <span className="font-black text-brand-blue text-xl">₹{orderData.totalAmount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400 font-bold uppercase tracking-widest text-xs">Estimated Delivery</span>
              <span className="font-bold text-emerald-600">{orderData.estimatedDelivery}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              to="/"
              className="flex items-center justify-center space-x-2 px-8 py-5 bg-slate-100 text-slate-700 font-bold rounded-full hover:bg-slate-200 transition-all"
            >
              <ShoppingBag size={18} />
              <span>Continue Shopping</span>
            </Link>
            <Link
              to="/products"
              className="flex items-center justify-center space-x-2 px-8 py-5 bg-brand-blue text-white font-bold rounded-full hover:bg-brand-light transition-all shadow-xl shadow-brand-blue/20"
            >
              <List size={18} />
              <span>View Orders</span>
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="mt-12 pt-8 border-t border-slate-100 flex items-center justify-center space-x-3 text-slate-400">
            <Package size={20} />
            <span className="text-sm">A confirmation email has been sent to your inbox.</span>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};

export default OrderSuccess;
