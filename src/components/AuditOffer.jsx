import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Copy, Check, Sparkles, Gift, ArrowRight } from 'lucide-react';

export default function AuditOffer({ onOpenHireModal, onTriggerToast }) {
  const [copied, setCopied] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText('DESIGN20');
    setCopied(true);
    
    // Fire festive confetti
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#C58B8B', '#C59B27', '#EADCCF']
    });

    if (onTriggerToast) {
      onTriggerToast({
        type: 'copy',
        title: 'PROMO CODE COPIED!',
        message: 'Use code DESIGN20 at checkout for 20% off your UX Strategy Audit.'
      });
    }

    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <section id="offer" className="py-20 lg:py-24 bg-[#FDFBF7] relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-gradient-to-br from-[#FAF4F0] via-white to-[#F4E8E1] rounded-3xl p-8 sm:p-12 border-2 border-[#EADCCF] shadow-xl overflow-hidden text-center"
        >
          {/* Decorative Top Accent */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#2C2523] text-[#C59B27] text-xs font-semibold uppercase tracking-wider mb-6 shadow-md">
            <Gift className="w-4 h-4" />
            SPECIAL INTRODUCTORY OFFER
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#2C2523] leading-tight max-w-3xl mx-auto">
            A Little Welcome Gift.<br />
            <span className="italic text-[#C58B8B] font-normal">Because First Impressions Matter.</span>
          </h2>

          <div className="space-y-2 text-base text-gray-600 font-sans max-w-xl mx-auto mt-4 leading-relaxed">
            <p className="font-serif italic text-lg text-[#2C2523]">
              You're discovering my design work for the first time.
            </p>
            <p>
              We're meeting each other for the first time.
            </p>
            <p className="font-semibold text-[#2C2523]">
              Feels like the perfect reason to celebrate.
            </p>
            <p className="text-lg font-serif text-[#C58B8B] font-bold">
              Get <span className="underline decoration-[#C59B27] underline-offset-4">20% OFF</span> your first UX Strategy Audit or Product Design Sprint.
            </p>
          </div>

          {/* Prominent Promo Code Box */}
          <div className="mt-8 max-w-sm mx-auto bg-white p-4 rounded-2xl border-2 border-dashed border-[#C58B8B] shadow-md flex items-center justify-between gap-4">
            <div className="text-left pl-2">
              <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-widest block">PROMO CODE</span>
              <span className="font-mono text-2xl font-bold text-[#2C2523] tracking-widest">DESIGN20</span>
            </div>

            <button
              onClick={handleCopyCode}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-1.5 shadow-sm ${
                copied
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#2C2523] hover:bg-[#1C1817] text-white'
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  Copied! ✨
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy Code
                </>
              )}
            </button>
          </div>

          {/* CTA Button */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onOpenHireModal}
              className="px-8 py-3.5 bg-[#2C2523] hover:bg-[#1C1817] text-white text-xs uppercase tracking-widest font-semibold rounded-2xl shadow-lg transition-all flex items-center gap-2"
            >
              Claim Offer & Book Sprint
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs font-serif italic text-gray-500 mt-6">
            Your first product sprint. Our first little memory together. ♡
          </p>

        </motion.div>

      </div>
    </section>
  );
}
