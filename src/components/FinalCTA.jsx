import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, PhoneCall } from 'lucide-react';

export default function FinalCTA({ onOpenHireModal }) {
  return (
    <section className="py-20 lg:py-28 bg-[#FDFBF7] relative border-t border-[#EADCCF]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF4F0] border border-[#EADCCF] text-xs font-semibold uppercase tracking-wider text-[#2C2523]">
            <Sparkles className="w-3.5 h-3.5 text-[#C59B27]" />
            LET'S CREATE SOMETHING UNFORGETTABLE
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-[#2C2523] leading-tight">
            Your Product Idea Called.<br />
            <span className="italic text-[#C58B8B] font-normal">It Wants Something New.</span>
          </h2>

          <div className="space-y-2 text-base text-gray-600 font-sans max-w-xl mx-auto leading-relaxed">
            <p className="font-serif italic text-lg text-[#2C2523]">
              Maybe it's a new mobile app redesign.
            </p>
            <p>
              Maybe it's that one design system you've been searching for.
            </p>
            <p className="font-medium text-[#2C2523]">
              Maybe you just want to try something different.
            </p>
            <p className="font-serif text-[#2C2523] text-lg">
              Whatever the reason—
            </p>
            <p className="text-lg font-serif italic text-[#C58B8B] font-semibold">
              start with a little conversation.
            </p>
            <p className="text-xs uppercase tracking-widest font-semibold text-gray-500 pt-1">
              You might just find your next favourite UI/UX designer.
            </p>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onOpenHireModal}
              className="px-8 py-4 bg-[#2C2523] hover:bg-[#1C1817] text-white text-xs uppercase tracking-widest font-semibold rounded-2xl shadow-xl hover:shadow-2xl transition-all flex items-center gap-2 hover:-translate-y-0.5"
            >
              <PhoneCall className="w-4 h-4 text-[#C59B27]" />
              Start Project & Book Call
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href="#works"
              className="px-8 py-4 bg-[#FAF4F0] hover:bg-[#EADCCF] text-[#2C2523] border border-[#EADCCF] text-xs uppercase tracking-widest font-semibold rounded-2xl transition-all"
            >
              Explore Selected Works
            </a>
          </div>

          <p className="text-xs font-serif italic text-gray-500 pt-6">
            New design. New metrics. Maybe even a whole new product experience. ♡
          </p>
        </motion.div>

      </div>
    </section>
  );
}
