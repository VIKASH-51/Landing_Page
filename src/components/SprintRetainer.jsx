import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Clock, CalendarCheck } from 'lucide-react';

export default function SprintRetainer({ onOpenHireModal }) {
  return (
    <section className="relative py-20 lg:py-24 overflow-hidden bg-[#1C1817] text-white border-y border-[#2C2523]">
      {/* Background Fashion / Studio Image Overlay */}
      <div className="absolute inset-0 opacity-20 bg-cover bg-center mix-blend-overlay" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1800&q=80')` }} />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1C1817] via-[#1C1817]/90 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl text-left space-y-6">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2C2523] border border-[#C59B27]/40 text-[#C59B27] text-xs font-semibold uppercase tracking-wider">
            <Clock className="w-3.5 h-3.5 animate-pulse" />
            LIMITED DESIGN SPRINT SLOTS (Q3 / Q4)
          </div>

          <h2 className="text-4xl sm:text-5xl font-serif font-bold leading-tight tracking-tight">
            Here Today.<br />
            <span className="italic text-[#C58B8B] font-normal">Gone Tomorrow? Maybe.</span>
          </h2>

          <div className="space-y-3 text-base text-gray-300 font-sans leading-relaxed">
            <p className="font-serif italic text-lg text-white">
              Some design services are built for high-volume factory churn.
            </p>
            <p>
              Some studios are made to craft an entrance, obsess over details, and disappear into your growth metrics.
            </p>
            <p className="font-semibold text-white">
              My dedicated 2-week design sprint slots and quarterly retainers are available for only 2 ambitious projects at a time.
            </p>
            <p className="text-xs uppercase tracking-widest font-semibold text-[#C59B27] pt-1">
              Love the craft? Don't leave your product experience for later.
            </p>
          </div>

          <div className="pt-4 flex flex-wrap items-center gap-4">
            <button
              onClick={onOpenHireModal}
              className="px-8 py-4 bg-[#C58B8B] hover:bg-[#b07878] text-white text-xs uppercase tracking-widest font-semibold rounded-2xl shadow-xl transition-all flex items-center gap-2"
            >
              <CalendarCheck className="w-4 h-4" />
              Reserve Your Design Sprint
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="pt-4 text-xs text-gray-400 font-mono">
            ⚡ Next available sprint start date: Monday, August 24
          </div>

        </div>
      </div>
    </section>
  );
}
