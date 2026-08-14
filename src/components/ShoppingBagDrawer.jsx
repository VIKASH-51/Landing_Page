import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, Tag, Sparkles } from 'lucide-react';

export default function ShoppingBagDrawer({ isOpen, onClose, items, onUpdateQuantity, onRemoveItem, onCheckout }) {
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [promoError, setPromoError] = useState('');

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountAmount = (subtotal * appliedDiscount) / 100;
  const shippingThreshold = 200;
  const finalTotal = Math.max(0, subtotal - discountAmount);
  const freeShippingProgress = Math.min(100, (subtotal / shippingThreshold) * 100);

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'WELCOME20') {
      setAppliedDiscount(20);
      setPromoError('');
    } else {
      setPromoError('Invalid code. Try WELCOME20 for 20% off!');
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
        />

        <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-screen max-w-md bg-[#FDFBF7] shadow-2xl flex flex-col justify-between border-l border-[#EADCCF]"
          >
            {/* Header */}
            <div className="p-6 border-b border-[#EADCCF] flex items-center justify-between bg-white/60">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-[#C58B8B]" />
                <h2 className="text-xl font-serif font-bold text-[#2C2523] tracking-wide">Your Shopping Bag</h2>
                <span className="bg-[#F4E8E1] text-[#2C2523] text-xs font-semibold px-2.5 py-0.5 rounded-full">
                  {items.reduce((acc, i) => acc + i.quantity, 0)} items
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-full text-gray-400 hover:text-[#2C2523] hover:bg-[#FAF4F0] transition-colors"
                aria-label="Close shopping bag"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Shipping Progress */}
            <div className="bg-[#FAF4F0] px-6 py-3 border-b border-[#EADCCF]">
              <div className="flex justify-between text-xs text-[#2C2523] font-medium mb-1.5">
                <span>
                  {subtotal >= shippingThreshold ? (
                    <span className="text-emerald-700 font-semibold flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" /> You've unlocked FREE Express Shipping!
                    </span>
                  ) : (
                    `Add $${(shippingThreshold - subtotal).toFixed(2)} more for FREE shipping!`
                  )}
                </span>
                <span className="text-gray-500 font-semibold">{Math.round(freeShippingProgress)}%</span>
              </div>
              <div className="w-full h-1.5 bg-[#EADCCF] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#C58B8B] to-[#C59B27] transition-all duration-500 rounded-full"
                  style={{ width: `${freeShippingProgress}%` }}
                />
              </div>
            </div>

            {/* Content / Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 divide-y divide-[#EADCCF]/60">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-[#F4E8E1] flex items-center justify-center text-[#C58B8B] mb-4">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-serif font-bold text-[#2C2523]">Your bag is currently empty</h3>
                  <p className="text-sm text-gray-500 mt-2 max-w-xs leading-relaxed">
                    Looks like you haven't added any pieces to your bag yet. Let's find something beautiful for you!
                  </p>
                  <button
                    onClick={onClose}
                    className="mt-6 px-6 py-2.5 bg-[#2C2523] text-white text-xs tracking-widest uppercase rounded-full hover:bg-[#1C1817] transition-all duration-300 shadow-md"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={`${item.id}-${item.selectedSize}`} className="pt-4 first:pt-0 flex gap-4 items-center">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-24 object-cover rounded-xl border border-[#EADCCF]"
                    />
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-serif font-semibold text-[#2C2523] text-base leading-snug">{item.name}</h4>
                          <p className="text-xs text-gray-500 mt-0.5">Size: <span className="font-medium text-[#2C2523]">{item.selectedSize || 'M'}</span></p>
                        </div>
                        <button
                          onClick={() => onRemoveItem(item.id, item.selectedSize)}
                          className="text-gray-400 hover:text-red-500 transition-colors p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex justify-between items-center mt-3">
                        <div className="flex items-center border border-[#EADCCF] rounded-lg bg-white overflow-hidden">
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.selectedSize, item.quantity - 1)}
                            className="p-1 text-gray-500 hover:bg-[#FAF4F0] transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 text-xs font-semibold text-[#2C2523]">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.selectedSize, item.quantity + 1)}
                            className="p-1 text-gray-500 hover:bg-[#FAF4F0] transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <p className="font-serif font-bold text-[#2C2523] text-base">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer / Checkout */}
            {items.length > 0 && (
              <div className="p-6 bg-white border-t border-[#EADCCF] space-y-4 shadow-lg">
                {/* Promo Code Input */}
                <div>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        placeholder="Promo code (e.g. WELCOME20)"
                        className="w-full pl-9 pr-3 py-2 text-xs border border-[#EADCCF] rounded-xl focus:outline-none focus:border-[#C58B8B] bg-[#FDFBF7]"
                      />
                    </div>
                    <button
                      onClick={handleApplyPromo}
                      className="px-4 py-2 bg-[#FAF4F0] border border-[#EADCCF] hover:bg-[#EADCCF] text-[#2C2523] text-xs font-semibold rounded-xl transition-colors"
                    >
                      Apply
                    </button>
                  </div>
                  {appliedDiscount > 0 && (
                    <p className="text-xs text-emerald-700 font-medium mt-1 flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> WELCOME20 applied ({appliedDiscount}% off)
                    </p>
                  )}
                  {promoError && (
                    <p className="text-xs text-rose-600 mt-1">{promoError}</p>
                  )}
                </div>

                {/* Pricing Summary */}
                <div className="space-y-1.5 text-xs text-gray-600 border-t border-[#EADCCF]/60 pt-3">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-medium text-[#2C2523]">${subtotal.toFixed(2)}</span>
                  </div>
                  {appliedDiscount > 0 && (
                    <div className="flex justify-between text-emerald-700 font-medium">
                      <span>Discount (20%)</span>
                      <span>-${discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Estimated Shipping</span>
                    <span className="font-medium text-[#2C2523]">
                      {subtotal >= shippingThreshold ? 'FREE' : '$12.00'}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-serif font-bold text-[#2C2523] pt-2 border-t border-[#EADCCF]">
                    <span>Total</span>
                    <span className="text-lg">${finalTotal.toFixed(2)}</span>
                  </div>
                </div>

                {/* Checkout Button */}
                <button
                  onClick={onCheckout}
                  className="w-full py-3.5 bg-[#2C2523] hover:bg-[#1C1817] text-white text-xs font-semibold uppercase tracking-widest rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
                >
                  Proceed to Checkout
                  <ArrowRight className="w-4 h-4" />
                </button>
                <p className="text-[11px] text-center text-gray-400">
                  🔒 Secure SSL Checkout • 30-Day Easy Boutique Returns
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
