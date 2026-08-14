import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';

export default function WishlistDrawer({ isOpen, onClose, items, onRemoveFromWishlist, onMoveToBag }) {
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
                <Heart className="w-5 h-5 text-[#C58B8B] fill-[#C58B8B]" />
                <h2 className="text-xl font-serif font-bold text-[#2C2523] tracking-wide">Your Wishlist</h2>
                <span className="bg-[#F4E8E1] text-[#2C2523] text-xs font-semibold px-2.5 py-0.5 rounded-full">
                  {items.length} saved
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-full text-gray-400 hover:text-[#2C2523] hover:bg-[#FAF4F0] transition-colors"
                aria-label="Close wishlist"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-[#FAF4F0] flex items-center justify-center text-[#C58B8B] mb-4">
                    <Heart className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-serif font-bold text-[#2C2523]">Your wishlist is empty</h3>
                  <p className="text-sm text-gray-500 mt-2 max-w-xs leading-relaxed">
                    Tap the heart icon on any product card to save your favorite boutique pieces for later.
                  </p>
                  <button
                    onClick={onClose}
                    className="mt-6 px-6 py-2.5 bg-[#2C2523] text-white text-xs tracking-widest uppercase rounded-full hover:bg-[#1C1817] transition-all"
                  >
                    Explore Arrivals
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex gap-4 items-center bg-white p-3.5 rounded-2xl border border-[#EADCCF]/80 shadow-sm">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-24 object-cover rounded-xl border border-[#EADCCF]"
                    />
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-serif font-semibold text-[#2C2523] text-base leading-snug">{item.name}</h4>
                          <p className="text-xs text-[#C58B8B] font-medium mt-0.5">{item.subtitle}</p>
                        </div>
                        <button
                          onClick={() => onRemoveFromWishlist(item.id)}
                          className="text-gray-400 hover:text-red-500 transition-colors p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex justify-between items-center mt-3">
                        <span className="font-serif font-bold text-[#2C2523] text-base">${item.price}</span>
                        <button
                          onClick={() => {
                            onMoveToBag(item);
                            onRemoveFromWishlist(item.id);
                          }}
                          className="px-3.5 py-1.5 bg-[#2C2523] hover:bg-[#1C1817] text-white text-xs font-medium rounded-xl flex items-center gap-1.5 transition-colors"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          Move to Bag
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 bg-white border-t border-[#EADCCF] text-center">
                <button
                  onClick={onClose}
                  className="w-full py-3 bg-[#FAF4F0] border border-[#EADCCF] text-[#2C2523] text-xs font-semibold uppercase tracking-widest rounded-xl hover:bg-[#EADCCF] transition-colors"
                >
                  Continue Browsing
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
