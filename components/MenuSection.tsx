
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MENU_DATA } from '../constants';
import { Builder } from './Builder';
import { Leaf, Flame, Plus } from 'lucide-react';
import { MenuItem } from '../types';
import { useCart } from '../context/CartContext';

const CategoryButton: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode }> = ({ active, onClick, children }) => (
  <button
    onClick={onClick}
    className={`px-6 py-3 rounded-full font-bold font-rounded whitespace-nowrap transition-all ${
      active ? 'bg-charcoal text-white shadow-lg scale-105' : 'bg-white text-charcoal hover:bg-gray-100 border border-gray-200'
    }`}
  >
    {children}
  </button>
);

export const MenuSection: React.FC = () => {
  const [view, setView] = useState<'signatures' | 'byo' | 'dons' | 'sides'>('signatures');
  const { addToCart } = useCart();

  const handleAddStandardItem = (item: MenuItem) => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: 1,
      details: item.description || 'Standard Item',
      isCustom: false
    });
  };

  const renderItemCard = (item: MenuItem) => (
    <motion.div
      key={item.id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex flex-col group"
    >
      {/* Image Section - Rounded Rectangle */}
      <div className="relative w-full aspect-[4/3] overflow-hidden rounded-[2rem] mb-6 shadow-sm group-hover:shadow-md transition-all"
        style={{ backgroundColor: '#f3eae1' }}
      >
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-contain p-6 transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            No Image
          </div>
        )}
        
        {/* Tags Floating */}
        <div className="absolute top-4 left-4 flex gap-2">
           {item.tags?.includes('vegan') && (
            <span className="flex items-center gap-1 text-[10px] uppercase font-bold text-white bg-green-600/90 backdrop-blur-md px-3 py-1.5 rounded-full">
              <Leaf size={10} /> Vegan
            </span>
          )}
          {item.tags?.includes('spicy') && (
            <span className="flex items-center gap-1 text-[10px] uppercase font-bold text-white bg-red-600/90 backdrop-blur-md px-3 py-1.5 rounded-full">
              <Flame size={10} /> Spicy
            </span>
          )}
        </div>
      </div>

      {/* Content Section - Clean, No Box */}
      <div className="flex flex-col flex-grow px-2">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-rounded font-extrabold text-xl uppercase text-charcoal leading-tight tracking-tight">
            {item.name}
          </h3>
        </div>
        
        <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-3">
          {item.description}
        </p>
        
        <div className="mt-auto flex items-center justify-between">
            <span className="text-xs text-gray-400 font-bold">
                {Math.floor(item.price * 150)} kJ
            </span>
            
            <div className="flex items-center gap-4">
                <span className="font-extrabold text-lg text-charcoal">${item.price.toFixed(2)}</span>
                <button 
                onClick={() => handleAddStandardItem(item)}
                className="bg-charcoal text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-salmon transition-colors shadow-lg transform active:scale-95"
                title="Add to Order"
                >
                <Plus size={20} />
                </button>
            </div>
        </div>
      </div>
    </motion.div>
  );

  return (
    <section id="menu-section" className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Tabs */}
        <div className="flex overflow-x-auto gap-3 pb-8 mb-8 scrollbar-hide justify-start md:justify-center px-2 sticky top-20 z-30 py-4">
          <CategoryButton active={view === 'signatures'} onClick={() => setView('signatures')}>Signature Bowls</CategoryButton>
          <CategoryButton active={view === 'dons'} onClick={() => setView('dons')}>Rice Bowls</CategoryButton>
          <CategoryButton active={view === 'byo'} onClick={() => setView('byo')}>Build Your Own</CategoryButton>
          <CategoryButton active={view === 'sides'} onClick={() => setView('sides')}>Sides & Drinks</CategoryButton>
        </div>

        {/* Content */}
        <div className="min-h-[500px]">
          {view === 'byo' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="max-w-4xl mx-auto">
                <Builder />
              </div>
            </motion.div>
          )}

          {view === 'signatures' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
              {MENU_DATA.signatureBowls.map(renderItemCard)}
            </div>
          )}

          {view === 'dons' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
              {MENU_DATA.riceDons.map(renderItemCard)}
            </div>
          )}

          {view === 'sides' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Drinks */}
              <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
                <h3 className="font-rounded font-extrabold text-2xl mb-8 text-charcoal uppercase">Drinks</h3>
                <div className="space-y-8">
                  {MENU_DATA.drinks.map((cat, idx) => (
                    <div key={idx} className="border-b border-gray-100 pb-6 last:border-0 last:pb-0">
                      <div className="flex justify-between font-bold text-lg mb-3 text-charcoal">
                        <span>{cat.name}</span>
                        <span>${cat.price.toFixed(2)}</span>
                      </div>
                      <p className="text-gray-500 text-sm mb-4">{cat.items.join(', ')}</p>
                      <div className="flex gap-2 flex-wrap">
                        {cat.items.map(drink => (
                          <button
                            key={drink}
                            onClick={() => addToCart({
                              id: `drink-${drink.toLowerCase().replace(/\s/g, '-')}`,
                              name: drink,
                              price: cat.price,
                              quantity: 1,
                              details: cat.name,
                              isCustom: false
                            })}
                            className="text-xs font-bold bg-rice text-charcoal hover:bg-salmon hover:text-white px-4 py-2 rounded-full transition-colors border border-gray-200 hover:border-salmon"
                          >
                            + {drink}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Snacks */}
              <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
                <h3 className="font-rounded font-extrabold text-2xl mb-8 text-charcoal uppercase">Snacks</h3>
                {MENU_DATA.snacks.map((item, idx) => (
                  <div key={idx} className="mb-10 last:mb-0">
                     {item.image && (
                        <div className="h-48 w-full rounded-3xl overflow-hidden mb-6 bg-gray-100">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                      )}
                    <div className="flex justify-between font-extrabold text-xl mb-2 text-charcoal uppercase">
                      <span>{item.name}</span>
                      <span className="text-salmon text-sm bg-salmon/10 px-3 py-1 rounded-full normal-case self-start">{item.pricingNote}</span>
                    </div>
                    <p className="text-gray-500 text-sm leading-relaxed mb-4">{item.description}</p>
                    <button 
                      onClick={() => addToCart({
                        id: `snack-${item.name.toLowerCase().replace(/\s/g, '-')}`,
                        name: item.name,
                        price: 6.99,
                        quantity: 1,
                        details: item.description,
                        isCustom: false
                      })}
                      className="w-full bg-charcoal text-white font-bold py-3 rounded-xl hover:bg-salmon transition-colors flex items-center justify-center gap-2"
                    >
                      Add to Order <Plus size={16}/>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
