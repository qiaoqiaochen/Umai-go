import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, ShoppingBag, ChevronRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

export const CartDrawer: React.FC = () => {
  const { isCartOpen, setIsCartOpen, items, removeFromCart, cartTotal } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate('/order-confirmation');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black z-[60]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-[70] flex flex-col border-l border-gray-100"
          >
            {/* Header */}
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-rice">
              <div className="flex items-center gap-3">
                <div className="bg-salmon/10 p-2 rounded-full text-salmon">
                  <ShoppingBag size={20} />
                </div>
                <h2 className="font-rounded font-bold text-xl text-charcoal">Your Order</h2>
              </div>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X size={24} className="text-gray-500" />
              </button>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center space-y-4 text-gray-400">
                  <ShoppingBag size={48} className="opacity-20" />
                  <p className="font-bold text-lg">Your cart is empty</p>
                  <p className="text-sm">Start adding some delicious bowls!</p>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="bg-wasabi/20 text-green-800 px-6 py-2 rounded-full font-bold text-sm hover:bg-wasabi/30 transition-colors"
                  >
                    Browse Menu
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <motion.div 
                    key={item.uniqueId}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    className="flex gap-4"
                  >
                    {/* Quantity (Static 1 for now) */}
                    <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-sm font-bold text-gray-600 shrink-0">
                      1x
                    </div>

                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-rounded font-bold text-charcoal">{item.name}</h4>
                        <span className="font-bold text-salmon text-sm">${item.price.toFixed(2)}</span>
                      </div>
                      <p className="text-xs text-gray-500 leading-relaxed mb-2 line-clamp-3">
                        {item.details}
                      </p>
                      <button 
                        onClick={() => removeFromCart(item.uniqueId)}
                        className="text-xs text-red-400 flex items-center gap-1 hover:text-red-600 transition-colors font-bold"
                      >
                        <Trash2 size={12} /> Remove
                      </button>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 bg-gray-50 border-t border-gray-100">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-bold text-gray-500">Subtotal</span>
                  <span className="font-rounded font-extrabold text-2xl text-charcoal">${cartTotal.toFixed(2)}</span>
                </div>
                <button 
                  onClick={handleCheckout}
                  className="w-full bg-salmon text-white py-4 rounded-xl font-rounded font-bold text-lg shadow-lg hover:bg-orange-600 hover:scale-105 transition-all flex justify-center items-center gap-2"
                >
                  Checkout <ChevronRight size={20} />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};