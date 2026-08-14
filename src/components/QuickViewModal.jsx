import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, Heart, ShoppingBag, Check, ShieldCheck, Truck, RefreshCw } from 'lucide-react';

export default function QuickViewModal({ product, isOpen, onClose, onAddToBag, isWishlisted, onToggleWishlist, onOpenSizeGuide }) {
  if (!isOpen || !product) return null;

  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'M');
  const [selectedImage, setSelectedImage] = useState(product.image);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-[#FDFBF7] max-w-3xl w-full rounded-3xl shadow-2xl overflow-hidden border border-[#EADCCF] z-10 my-8"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2.5 bg-white/80 backdrop-blur-md rounded-full text-gray-500 hover:text-[#2C2523] hover:bg-white transition-colors border border-[#EADCCF]"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Image Gallery */}
            <div className="p-6 bg-[#FAF4F0] flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#EADCCF]">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-[#EADCCF]/80 shadow-md">
                <img
                  src={selectedImage}
                  alt={product.name}
                  className="w-full h-full object-cover transition-all duration-500"
                />
                <span className="absolute top-3 left-3 bg-[#2C2523] text-white text-[10px] uppercase font-semibold px-3 py-1 rounded-full">
                  {product.badge}
                </span>
              </div>
              <div className="flex gap-3 mt-4">
                {[product.image, product.hoverImage].map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(img)}
                    className={`w-16 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                      selectedImage === img ? 'border-[#C58B8B] scale-105' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Details & Actions */}
            <div className="p-6 md:p-8 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs text-gray-500 font-medium">
                    {product.rating} ({product.reviewsCount} boutique reviews)
                  </span>
                </div>

                <h3 className="text-2xl font-serif font-bold text-[#2C2523] leading-tight">{product.name}</h3>
                <p className="text-xs text-[#C58B8B] font-medium mt-1 uppercase tracking-wider">{product.subtitle}</p>
                <div className="mt-3 text-2xl font-serif font-bold text-[#2C2523]">${product.price}</div>

                <p className="text-xs text-gray-600 leading-relaxed mt-4">
                  {product.description}
                </p>

                {/* Size Selector */}
                <div className="mt-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#2C2523]">Select Size</span>
                    <button
                      onClick={onOpenSizeGuide}
                      className="text-xs text-[#C58B8B] hover:underline font-medium"
                    >
                      Size Guide
                    </button>
                  </div>
                  <div className="flex gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`w-10 h-10 rounded-xl text-xs font-semibold transition-all border ${
                          selectedSize === size
                            ? 'bg-[#2C2523] text-white border-[#2C2523] shadow-md'
                            : 'bg-white text-[#2C2523] border-[#EADCCF] hover:border-[#C58B8B]'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Garment details bullet points */}
                <div className="mt-6 pt-4 border-t border-[#EADCCF]/80 space-y-2">
                  {product.details.map((detail, index) => (
                    <div key={index} className="flex items-center gap-2 text-xs text-gray-600">
                      <Check className="w-3.5 h-3.5 text-[#C58B8B]" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      onAddToBag({ ...product, selectedSize });
                      onClose();
                    }}
                    className="flex-1 py-3.5 bg-[#2C2523] hover:bg-[#1C1817] text-white text-xs uppercase tracking-widest font-semibold rounded-2xl flex items-center justify-center gap-2 transition-all duration-300 shadow-md"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    Add To Shopping Bag
                  </button>
                  <button
                    onClick={() => onToggleWishlist(product)}
                    className={`p-3.5 rounded-2xl border transition-all ${
                      isWishlisted
                        ? 'bg-[#F4E8E1] border-[#C58B8B] text-[#C58B8B]'
                        : 'bg-white border-[#EADCCF] text-gray-600 hover:text-[#C58B8B]'
                    }`}
                    aria-label="Wishlist"
                  >
                    <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                  </button>
                </div>

                {/* Trust Badges */}
                <div className="grid grid-cols-3 gap-2 text-[11px] text-gray-500 pt-2 border-t border-[#EADCCF]/60 text-center">
                  <div className="flex flex-col items-center gap-1">
                    <Truck className="w-3.5 h-3.5 text-[#C58B8B]" />
                    <span>Free Shipping $200+</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#C58B8B]" />
                    <span>Authentic Quality</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <RefreshCw className="w-3.5 h-3.5 text-[#C58B8B]" />
                    <span>30-Day Returns</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
