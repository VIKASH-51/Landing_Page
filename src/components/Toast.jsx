import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Heart, ShoppingBag, Sparkles, X } from 'lucide-react';

export default function Toast({ toast, onClose }) {
  if (!toast) return null;

  const icons = {
    bag: <ShoppingBag className="w-5 h-5 text-[#C58B8B]" />,
    wishlist: <Heart className="w-5 h-5 text-[#C58B8B] fill-[#C58B8B]" />,
    copy: <Sparkles className="w-5 h-5 text-[#C59B27]" />,
    success: <CheckCircle2 className="w-5 h-5 text-emerald-600" />
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.95 }}
        className="fixed bottom-6 right-6 z-50 max-w-sm w-full bg-white/95 backdrop-blur-md border border-[#EADCCF] shadow-xl rounded-2xl p-4 flex items-center gap-3 text-[#2C2523]"
      >
        <div className="p-2 rounded-xl bg-[#FAF4F0] flex-shrink-0">
          {icons[toast.type] || icons.success}
        </div>
        <div className="flex-1 text-sm">
          <p className="font-semibold text-xs uppercase tracking-wider text-[#C58B8B]">{toast.title || 'XXXXXXXX Studio'}</p>
          <p className="text-[#2C2523] font-medium leading-snug">{toast.message}</p>
        </div>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 p-1 transition-colors"
          aria-label="Close notification"
        >
          <X className="w-4 h-4" />
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
