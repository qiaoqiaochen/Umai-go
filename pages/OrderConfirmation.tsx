import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, ChevronLeft, Mail, Loader2, CreditCard, Lock, Calendar, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';

// Simple Apple Logo Component
const AppleLogo = () => (
  <svg viewBox="0 0 384 512" fill="currentColor" height="1.2em" width="1.2em" className="mb-1">
    <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 52.3-11.4 69.5-34.3z" />
  </svg>
);

type CheckoutStep = 'review' | 'payment' | 'success';

export const OrderConfirmation: React.FC = () => {
  const navigate = useNavigate();
  const { items, cartTotal, clearCart } = useCart();
  
  const [step, setStep] = useState<CheckoutStep>('review');
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderNum, setOrderNum] = useState('');
  const [finalItems, setFinalItems] = useState(items);

  // Payment Form State
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');

  useEffect(() => {
    if (items.length === 0 && step !== 'success') {
      navigate('/menu');
    }
  }, [items, step, navigate]);

  const handlePayment = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsProcessing(true);
    
    // Simulate Payment Processing & Order Creation
    setTimeout(() => {
      const newOrderNum = '#' + Math.floor(100000 + Math.random() * 900000);
      setOrderNum(newOrderNum);
      setFinalItems([...items]); // Save state for receipt
      clearCart(); 
      
      setIsProcessing(false);
      setStep('success');
      
      console.log(`Payment Successful. Order ${newOrderNum} generated.`);
      console.log(`Receipt sent to is.qiaoqiaochen@gmail.com`);
    }, 2000);
  };

  // Format card number with spaces
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      setCardNumber(parts.join(' '));
    } else {
      setCardNumber(v);
    }
  };

  if (step === 'success') {
    return (
      <div className="min-h-screen bg-rice flex items-center justify-center p-4">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white p-8 rounded-3xl shadow-xl max-w-md w-full text-center border border-gray-100"
        >
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="w-24 h-24 bg-wasabi/20 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600"
          >
            <CheckCircle size={56} strokeWidth={2.5} />
          </motion.div>
          
          <h1 className="font-rounded font-extrabold text-3xl text-charcoal mb-2">Order Confirmed!</h1>
          <p className="text-gray-500 mb-8">Order Number: <span className="font-bold text-charcoal text-xl">{orderNum}</span></p>
          
          <div className="bg-gray-50 p-5 rounded-2xl mb-8 text-left border border-gray-100">
            <div className="flex items-start gap-4">
              <div className="bg-salmon/10 p-2 rounded-full text-salmon">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-sm font-bold text-charcoal mb-1">Confirmation Email Sent</p>
                <p className="text-sm text-gray-500 break-all">Receipt sent to <span className="text-salmon font-bold">is.qiaoqiaochen@gmail.com</span></p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
             <Link 
              to="/" 
              className="block w-full bg-salmon text-white font-bold py-4 rounded-xl hover:bg-orange-600 transition-colors font-rounded text-lg"
            >
              Return Home
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-rice py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <button 
          onClick={() => step === 'payment' ? setStep('review') : navigate('/menu')} 
          className="flex items-center gap-2 text-gray-500 hover:text-charcoal font-bold mb-8 transition-colors"
        >
          <ChevronLeft size={20} /> {step === 'payment' ? 'Back to Order Details' : 'Back to Menu'}
        </button>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content Area */}
          <div className="flex-grow space-y-6">
            
            {/* Progress Indicator */}
            <div className="flex items-center gap-4 mb-6">
              <div className={`flex-1 h-2 rounded-full ${step === 'review' ? 'bg-salmon' : 'bg-wasabi'}`}></div>
              <div className={`flex-1 h-2 rounded-full ${step === 'payment' ? 'bg-salmon' : 'bg-gray-200'}`}></div>
            </div>

            <AnimatePresence mode="wait">
              {step === 'review' ? (
                <motion.div 
                  key="review"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden"
                >
                  <div className="bg-charcoal p-6 text-white flex justify-between items-center">
                    <h1 className="font-rounded font-extrabold text-2xl">Review Your Order</h1>
                    <span className="bg-white/10 px-3 py-1 rounded-full text-sm">{items.length} Items</span>
                  </div>
                  
                  <div className="p-6 space-y-6">
                    {items.map((item) => (
                      <div key={item.uniqueId} className="flex justify-between items-start border-b border-gray-100 pb-6 last:border-0 last:pb-0">
                        <div>
                          <h3 className="font-bold text-lg text-charcoal mb-1">{item.name}</h3>
                          <p className="text-sm text-gray-500 leading-relaxed max-w-md">
                            {item.details}
                          </p>
                        </div>
                        <span className="font-bold text-salmon ml-4">${item.price.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  key="payment"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden"
                >
                  <div className="bg-charcoal p-6 text-white flex items-center gap-3">
                    <ShieldCheck className="text-wasabi" />
                    <h1 className="font-rounded font-extrabold text-2xl">Secure Checkout</h1>
                  </div>

                  <div className="p-8 space-y-8">
                    
                    {/* Apple Pay Option */}
                    <div>
                      <h3 className="font-bold text-gray-700 mb-4">Express Checkout</h3>
                      <button 
                        onClick={() => handlePayment()}
                        disabled={isProcessing}
                        className="w-full bg-black text-white h-14 rounded-xl flex items-center justify-center gap-2 font-bold text-lg hover:bg-gray-900 transition-transform hover:scale-[1.01] active:scale-[0.99]"
                      >
                        <AppleLogo /> Pay with Apple Pay
                      </button>
                    </div>

                    <div className="relative flex py-2 items-center">
                      <div className="flex-grow border-t border-gray-200"></div>
                      <span className="flex-shrink-0 mx-4 text-gray-400 text-sm font-bold">OR PAY WITH CARD</span>
                      <div className="flex-grow border-t border-gray-200"></div>
                    </div>

                    {/* Card Form */}
                    <form id="payment-form" onSubmit={handlePayment} className="space-y-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Cardholder Name</label>
                          <input 
                            required
                            type="text" 
                            value={cardName}
                            onChange={(e) => setCardName(e.target.value)}
                            placeholder="John Doe"
                            className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-salmon focus:ring-2 focus:ring-salmon/20 outline-none transition-all font-medium text-charcoal"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Card Number</label>
                          <div className="relative">
                            <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                            <input 
                              required
                              type="text" 
                              value={cardNumber}
                              onChange={handleCardNumberChange}
                              placeholder="0000 0000 0000 0000"
                              maxLength={19}
                              className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-salmon focus:ring-2 focus:ring-salmon/20 outline-none transition-all font-medium text-charcoal font-mono"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Expiry</label>
                            <div className="relative">
                              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                              <input 
                                required
                                type="text" 
                                value={expiry}
                                onChange={(e) => {
                                  const v = e.target.value.replace(/[^0-9]/g, '');
                                  if (v.length > 2) {
                                    setExpiry(v.substring(0,2) + '/' + v.substring(2,4));
                                  } else {
                                    setExpiry(v);
                                  }
                                }}
                                placeholder="MM/YY"
                                maxLength={5}
                                className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-salmon focus:ring-2 focus:ring-salmon/20 outline-none transition-all font-medium text-charcoal font-mono"
                              />
                            </div>
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">CVC</label>
                            <div className="relative">
                              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                              <input 
                                required
                                type="text" 
                                value={cvc}
                                onChange={(e) => setCvc(e.target.value.replace(/[^0-9]/g, ''))}
                                placeholder="123"
                                maxLength={4}
                                className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-salmon focus:ring-2 focus:ring-salmon/20 outline-none transition-all font-medium text-charcoal font-mono"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </form>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Summary Sidebar */}
          <div className="lg:w-96">
            <div className="bg-white p-6 rounded-3xl shadow-lg border border-gray-100 sticky top-24">
              <h3 className="font-rounded font-bold text-xl mb-6 text-charcoal border-b border-gray-100 pb-4">Order Summary</h3>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-bold">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Service Fee</span>
                  <span className="font-bold">$2.50</span>
                </div>
                <div className="flex justify-between text-charcoal font-extrabold text-xl pt-4 border-t border-gray-100">
                  <span>Total</span>
                  <span className="text-salmon">${(cartTotal + 2.50).toFixed(2)}</span>
                </div>
              </div>
              
              {step === 'review' ? (
                <button
                  onClick={() => setStep('payment')}
                  className="w-full bg-salmon text-white py-4 rounded-xl font-bold font-rounded text-lg shadow-lg hover:bg-orange-600 hover:scale-105 transition-all flex justify-center items-center gap-2"
                >
                  Proceed to Payment
                </button>
              ) : (
                <button
                  type="submit"
                  form="payment-form"
                  disabled={isProcessing}
                  className="w-full bg-salmon text-white py-4 rounded-xl font-bold font-rounded text-lg shadow-lg hover:bg-orange-600 hover:scale-105 transition-all disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="animate-spin" /> Processing...
                    </>
                  ) : (
                    <>
                      Pay ${(cartTotal + 2.50).toFixed(2)}
                    </>
                  )}
                </button>
              )}

              <div className="mt-6 text-center">
                <p className="text-xs text-gray-400 flex items-center justify-center gap-1">
                  <Lock size={12} /> Secure SSL Encryption
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
