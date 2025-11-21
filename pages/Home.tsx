
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Utensils, Heart, Truck, ArrowDown } from 'lucide-react';
import { Mascot } from '../components/Mascot';

export const Home: React.FC = () => {
  return (
    <div className="bg-rice min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-12 pb-20 overflow-hidden min-h-[85vh] flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="md:w-1/2 text-center md:text-left">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span className="bg-wasabi/20 text-green-700 px-4 py-2 rounded-full font-bold text-sm uppercase tracking-wider mb-6 inline-block">
                  Fresh • Healthy • Delicious
                </span>
                <h1 className="font-rounded font-extrabold text-5xl md:text-7xl text-charcoal leading-tight mb-6">
                  Build Your <br/>
                  <span className="text-salmon">Perfect Bowl</span>
                </h1>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-lg mx-auto md:mx-0">
                  Japanese flavors meet Hawaiian style. Choose from fresh sashimi, tender sous-vide chicken, and a rainbow of crunchy toppings.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                  <Link 
                    to="/menu"
                    className="bg-salmon text-white px-8 py-4 rounded-full font-rounded font-bold text-lg shadow-xl hover:bg-orange-600 hover:scale-105 transition-all flex items-center justify-center gap-2"
                  >
                    Start Ordering <ArrowRight size={20} />
                  </Link>
                  <Link 
                    to="/about" 
                    className="bg-white text-charcoal px-8 py-4 rounded-full font-rounded font-bold text-lg shadow-md border border-gray-100 hover:bg-gray-50 transition-all"
                  >
                    Our Story
                  </Link>
                </div>
              </motion.div>
            </div>
            
            <div className="md:w-1/2 relative">
              {/* Abstract blob background */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-salmon/10 rounded-full blur-3xl -z-10"></div>
              <div className="w-full max-w-md mx-auto">
                <Mascot className="w-full drop-shadow-2xl" />
              </div>
            </div>
          </div>
        </div>
        
        {/* Background decorative wave */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none transform rotate-180">
          <svg className="relative block w-full h-[100px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-white"></path>
          </svg>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="font-rounded font-extrabold text-4xl text-charcoal mb-16">How to Umai Go</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: <Utensils size={40} />, title: "Pick Your Base", desc: "Sushi rice, brown rice, noodles or salad." },
              { icon: <Heart size={40} />, title: "Choose Protein", desc: "Fresh salmon, tuna, chicken or tofu." },
              { icon: <Truck size={40} />, title: "We Deliver", desc: "Fresh to your door or ready for pickup." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="bg-rice p-8 rounded-3xl shadow-lg border border-gray-100"
              >
                <div className="w-20 h-20 bg-salmon/20 text-salmon rounded-full flex items-center justify-center mx-auto mb-6">
                  {item.icon}
                </div>
                <h3 className="font-rounded font-bold text-xl mb-4 text-charcoal">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
