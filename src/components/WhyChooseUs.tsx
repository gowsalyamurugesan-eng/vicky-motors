import React from 'react';
import { ShieldCheck, Truck, BadgePercent, Headset } from 'lucide-react';
import { motion } from 'motion/react';

const features = [
  {
    icon: <ShieldCheck size={32} />,
    title: 'Genuine Parts Guarantee',
    desc: 'We source only 100% authentic parts from trusted manufacturers.'
  },
  {
    icon: <Truck size={32} />,
    title: 'Fast Shipping Across India',
    desc: 'Quick and reliable delivery to your doorstep, anywhere in India.'
  },
  {
    icon: <BadgePercent size={32} />,
    title: 'Affordable Pricing',
    desc: 'Premium quality parts at competitive prices you can afford.'
  },
  {
    icon: <Headset size={32} />,
    title: 'Expert Automotive Support',
    desc: 'Our specialists are ready to help you find the perfect part.'
  }
];

const WhyChooseUs = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:bg-brand-blue hover:text-white transition-all duration-500 group"
            >
              <div className="text-brand-light mb-6 group-hover:text-white transition-colors">
                {f.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{f.title}</h3>
              <p className="text-slate-500 group-hover:text-slate-200 text-sm leading-relaxed transition-colors">
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
