import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { Mascot } from './Mascot';
import { useCart } from '../context/CartContext';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { setIsCartOpen, cartCount } = useCart();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-rice/90 backdrop-blur-md border-b-4 border-salmon">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-16 h-16 -mb-2">
              <Mascot />
            </div>
            <div className="flex flex-col justify-center">
              <span className="font-rounded font-extrabold text-2xl text-charcoal tracking-tight leading-none group-hover:text-salmon transition-colors">
                UMAI GO
              </span>
              <span className="text-[9px] font-bold uppercase tracking-widest text-charcoal/80">Japanese Poke Bowl</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`font-rounded font-bold text-lg transition-colors duration-200 ${
                  isActive(link.path) ? 'text-salmon' : 'text-charcoal hover:text-salmon'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <button 
              onClick={() => setIsCartOpen(true)}
              className="bg-salmon text-white px-6 py-2 rounded-full font-rounded font-bold shadow-lg hover:bg-orange-600 hover:scale-105 transition-all flex items-center gap-2 relative"
            >
              <span>Order Now</span>
              <ShoppingBag size={18} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-wasabi text-charcoal text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full border-2 border-white shadow-sm">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center gap-4">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="bg-salmon text-white p-2 rounded-full shadow-lg relative"
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-wasabi text-charcoal text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-charcoal hover:text-salmon focus:outline-none"
            >
              {isOpen ? <X size={32} /> : <Menu size={32} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 shadow-xl absolute w-full z-40">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-3 rounded-xl text-base font-rounded font-bold ${
                  isActive(link.path) ? 'bg-salmon/10 text-salmon' : 'text-charcoal hover:bg-gray-50'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4">
              <button
                onClick={() => {
                  setIsOpen(false);
                  setIsCartOpen(true);
                }}
                className="block w-full text-center bg-salmon text-white px-4 py-3 rounded-full font-rounded font-bold shadow-md hover:bg-orange-600"
              >
                View Cart ({cartCount})
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};