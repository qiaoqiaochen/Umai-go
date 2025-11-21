import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronRight, ChevronLeft, Check, Plus, Minus 
} from 'lucide-react';
import { BuilderState, BUILDER_STEPS, BuilderOption } from '../types';
import { 
  SIZE_PRICES, BASES, PROTEINS, SIDES, DRESSINGS, CRUNCHES 
} from '../constants';
import { useCart } from '../context/CartContext';

const INITIAL_STATE: BuilderState = {
  size: 'Regular',
  base: null,
  protein: null,
  sides: [],
  dressings: [],
  crunches: []
};

// Helper to get name from ID
const getName = (id: string | null, list: any[]) => {
  if (!id) return '';
  const item = list.find(x => x.id === id);
  return item ? item.name : id;
};

const getNames = (ids: string[], list: any[]) => {
  if (!ids || !ids.length) return '';
  return ids.map(id => {
    const item = list.find(x => x.id === id);
    return item ? item.name : id;
  }).join(', ');
};

export const Builder: React.FC = () => {
  const { addToCart } = useCart();
  const [step, setStep] = useState(1);
  const [state, setState] = useState<BuilderState>(INITIAL_STATE);
  const [totalPrice, setTotalPrice] = useState(0);

  // Calculate price whenever state changes
  useEffect(() => {
    let price = SIZE_PRICES[state.size];

    // Add Protein Price
    if (state.protein) {
      const p = PROTEINS.find(x => x.id === state.protein);
      if (p) price += p.priceExtra;
    }

    // Add Side Prices (Some are extra, some free - logic based on provided data)
    state.sides.forEach(sideId => {
      const s = SIDES.find(x => x.id === sideId);
      if (s) price += s.priceExtra;
    });

    // Add Dressing/Crunch Prices (Usually free but generic handler)
    state.crunches.forEach(cId => {
      const c = CRUNCHES.find(x => x.id === cId);
      if (c) price += c.priceExtra;
    });

    setTotalPrice(price);
  }, [state]);

  const handleOptionSelect = (
    category: keyof BuilderState, 
    id: string, 
    multi: boolean = false,
    limit: number = 1
  ) => {
    setState(prev => {
      const current = prev[category];
      
      if (Array.isArray(current)) {
        // Toggle logic for arrays
        if (current.includes(id)) {
          return { ...prev, [category]: current.filter(item => item !== id) };
        }
        if (current.length < limit) {
          return { ...prev, [category]: [...current, id] };
        }
        return prev;
      } else {
        // Single select logic
        return { ...prev, [category]: id };
      }
    });
  };

  const canProceed = () => {
    if (step === 1) return !!state.base;
    if (step === 2) return !!state.protein;
    if (step === 3) return state.sides.length > 0 && state.sides.length <= 5;
    if (step === 4) return state.dressings.length > 0 && state.dressings.length <= 2;
    return true;
  };

  const nextStep = () => {
    if (canProceed() && step < 5) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleAddToCart = () => {
    // Construct a readable string for the details
    const detailsParts = [
      `Size: ${state.size}`,
      `Base: ${getName(state.base, BASES)}`,
      `Protein: ${getName(state.protein, PROTEINS)}`
    ];
    
    const sideNames = getNames(state.sides, SIDES);
    if (sideNames) detailsParts.push(`Sides: ${sideNames}`);
    
    const dressingNames = getNames(state.dressings, DRESSINGS);
    if (dressingNames) detailsParts.push(`Dressing: ${dressingNames}`);
    
    const crunchNames = getNames(state.crunches, CRUNCHES);
    if (crunchNames) detailsParts.push(`Crunch: ${crunchNames}`);

    addToCart({
      id: 'custom-bowl',
      name: `Custom ${state.size} Bowl`,
      price: totalPrice,
      quantity: 1,
      details: detailsParts.join(' • '),
      isCustom: true,
      builderState: state
    });

    // Reset builder (optional, but good UX to reset or keep? let's reset for fresh start)
    setState(INITIAL_STATE);
    setStep(1);
  };

  const renderOptionCard = (opt: BuilderOption, isSelected: boolean, onClick: () => void) => (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`w-full text-left p-4 rounded-2xl border-2 transition-all flex items-center justify-between ${
        isSelected 
          ? 'border-salmon bg-salmon/10 shadow-md' 
          : 'border-gray-200 bg-white hover:border-salmon/50'
      }`}
    >
      <div>
        <div className="font-bold font-rounded text-charcoal">{opt.name}</div>
        {opt.priceExtra > 0 && (
          <div className="text-xs text-salmon font-bold">+${opt.priceExtra.toFixed(2)}</div>
        )}
      </div>
      {isSelected && <div className="bg-salmon text-white p-1 rounded-full"><Check size={16}/></div>}
    </motion.button>
  );

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="bg-rice p-6 border-b border-gray-100">
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-rounded font-extrabold text-2xl text-charcoal">Build Your Own</h2>
          <div className="bg-white px-4 py-2 rounded-full shadow-sm border border-salmon/20">
            <span className="font-rounded font-bold text-xl text-salmon">${totalPrice.toFixed(2)}</span>
          </div>
        </div>

        {/* Size Selector */}
        <div className="flex gap-4 mb-6">
          {(['Regular', 'Large'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setState(prev => ({ ...prev, size: s }))}
              className={`flex-1 py-3 px-4 rounded-xl font-bold font-rounded text-center transition-all ${
                state.size === s 
                  ? 'bg-salmon text-white shadow-lg' 
                  : 'bg-white text-charcoal border-2 border-transparent hover:border-salmon/30'
              }`}
            >
              {s} <span className="text-xs block opacity-90">${SIZE_PRICES[s]}</span>
            </button>
          ))}
        </div>

        {/* Stepper Progress */}
        <div className="flex items-center justify-between relative">
          <div className="absolute left-0 top-1/2 w-full h-1 bg-gray-200 -z-10 rounded-full"></div>
          {BUILDER_STEPS.map((s) => {
            const isActive = s.id === step;
            const isCompleted = s.id < step;
            return (
              <div 
                key={s.id} 
                className={`flex flex-col items-center gap-2 bg-rice px-2 transition-colors duration-300`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm border-2 ${
                  isActive || isCompleted ? 'bg-wasabi border-wasabi text-charcoal' : 'bg-white border-gray-300 text-gray-400'
                }`}>
                  {isCompleted ? <Check size={14} /> : s.id}
                </div>
                <span className={`text-xs font-bold hidden md:block ${isActive ? 'text-charcoal' : 'text-gray-400'}`}>{s.title}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Content Area */}
      <div className="p-6 min-h-[400px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            <h3 className="font-rounded font-bold text-xl mb-4 flex items-center gap-2">
              {step}. {BUILDER_STEPS[step-1].title}
              <span className="text-sm font-normal text-gray-500 bg-gray-100 px-2 py-1 rounded-md">
                {step === 1 && "Select 1"}
                {step === 2 && "Select 1"}
                {step === 3 && "Select up to 5"}
                {step === 4 && "Select up to 2"}
                {step === 5 && "Optional"}
              </span>
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {step === 1 && BASES.map(opt => renderOptionCard(opt, state.base === opt.id, () => handleOptionSelect('base', opt.id)))}
              {step === 2 && PROTEINS.map(opt => renderOptionCard(opt, state.protein === opt.id, () => handleOptionSelect('protein', opt.id)))}
              {step === 3 && SIDES.map(opt => renderOptionCard(opt, state.sides.includes(opt.id), () => handleOptionSelect('sides', opt.id, true, 5)))}
              {step === 4 && DRESSINGS.map(opt => renderOptionCard(opt, state.dressings.includes(opt.id), () => handleOptionSelect('dressings', opt.id, true, 2)))}
              {step === 5 && CRUNCHES.map(opt => renderOptionCard(opt, state.crunches.includes(opt.id), () => handleOptionSelect('crunches', opt.id, true, 5)))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer Actions */}
      <div className="p-6 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
        <button
          onClick={prevStep}
          disabled={step === 1}
          className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-colors ${
            step === 1 ? 'text-gray-300 cursor-not-allowed' : 'text-charcoal hover:bg-gray-200'
          }`}
        >
          <ChevronLeft size={20} /> Back
        </button>

        {step < 5 ? (
          <button
            onClick={nextStep}
            disabled={!canProceed()}
            className={`flex items-center gap-2 px-8 py-3 rounded-full font-bold shadow-lg transition-all ${
              canProceed() 
                ? 'bg-salmon text-white hover:bg-orange-600 hover:scale-105' 
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            Next <ChevronRight size={20} />
          </button>
        ) : (
          <button
            className="bg-wasabi text-charcoal px-8 py-3 rounded-full font-bold shadow-lg hover:bg-green-300 hover:scale-105 transition-all flex items-center gap-2"
            onClick={handleAddToCart}
          >
            <Plus size={20} />
            Add to Cart - ${totalPrice.toFixed(2)}
          </button>
        )}
      </div>
    </div>
  );
};