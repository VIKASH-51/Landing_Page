import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Layers, MousePointerClick, Smartphone, CheckCircle, Star } from 'lucide-react';
import { FigmaIcon } from './BrandIcons';

export default function Hero({ onOpenHireModal }) {
  const [activeTab, setActiveTab] = useState('mobile');

  return (
    <section className="relative pt-12 pb-20 lg:py-24 overflow-hidden bg-[#FDFBF7]">
      {/* Background Decorative Gradients */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-[#F4E8E1] rounded-full filter blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#EADCCF] rounded-full filter blur-3xl opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF4F0] border border-[#EADCCF] shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#C59B27]" />
              <span className="text-[11px] font-semibold tracking-wider uppercase text-[#2C2523]">
                SENIOR UI/UX DESIGNER • DIGITAL PRODUCT STRATEGIST
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-[#2C2523] leading-[1.1] tracking-tight">
              Craft a Little Magic.<br />
              <span className="italic text-[#C58B8B] font-normal">Design a Lot of You.</span>
            </h1>

            {/* Copy */}
            <div className="space-y-3 text-base sm:text-lg text-gray-600 leading-relaxed font-sans max-w-2xl">
              <p className="font-serif italic text-xl text-[#2C2523]">
                Some apps are just screens.
              </p>
              <p>
                And then there are those interfaces that make users look in awe one more time before they leave.
              </p>
              <p className="font-semibold text-[#2C2523]">
                That's what I'm here for.
              </p>
              <p className="text-sm sm:text-base text-gray-600">
                A fresh studio approach for mobile apps, SaaS dashboards, e-commerce storefronts, design systems, and everything in between.
              </p>
              <p className="text-xs uppercase tracking-widest font-semibold text-[#C58B8B] pt-1">
                New ideas. Fresh UX flows. A whole lot of clarity.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href="#works"
                className="px-7 py-3.5 bg-[#2C2523] hover:bg-[#1C1817] text-white text-xs uppercase tracking-widest font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 group hover:-translate-y-0.5"
              >
                View Selected Works
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                onClick={onOpenHireModal}
                className="px-7 py-3.5 bg-[#FAF4F0] hover:bg-[#EADCCF] text-[#2C2523] border border-[#EADCCF] text-xs uppercase tracking-widest font-semibold rounded-2xl transition-all duration-300"
              >
                Book a Discovery Call
              </button>
            </div>

            {/* Small Text & Trust Pills */}
            <div className="pt-6 border-t border-[#EADCCF]/80 flex flex-wrap items-center gap-6 text-xs text-gray-500 font-medium">
              <span className="flex items-center gap-1.5 text-[#2C2523] font-semibold">
                <CheckCircle className="w-4 h-4 text-[#C58B8B]" />
                Handpicked UX logic. Styled with love. Made for your users.
              </span>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-4 pt-4 text-left max-w-lg">
              <div className="bg-white/80 p-3.5 rounded-2xl border border-[#EADCCF] shadow-sm">
                <div className="text-2xl font-serif font-bold text-[#2C2523]">8+</div>
                <div className="text-[11px] text-gray-500 font-medium uppercase tracking-wider">Years Experience</div>
              </div>
              <div className="bg-white/80 p-3.5 rounded-2xl border border-[#EADCCF] shadow-sm">
                <div className="text-2xl font-serif font-bold text-[#2C2523]">60+</div>
                <div className="text-[11px] text-gray-500 font-medium uppercase tracking-wider">Projects Shipped</div>
              </div>
              <div className="bg-white/80 p-3.5 rounded-2xl border border-[#EADCCF] shadow-sm">
                <div className="text-2xl font-serif font-bold text-[#C58B8B]">$10M+</div>
                <div className="text-[11px] text-gray-500 font-medium uppercase tracking-wider">Client Funding</div>
              </div>
            </div>
          </motion.div>

          {/* Right Showcase Column (Editorial UI Mockup) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            {/* Outer Interactive Mockup Container */}
            <div className="relative rounded-3xl p-3 bg-white border border-[#EADCCF] shadow-2xl overflow-hidden hover-lift">
              {/* Top Window Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#FAF4F0] rounded-t-2xl border-b border-[#EADCCF]">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-400" />
                  <div className="w-3 h-3 rounded-full bg-amber-400" />
                  <div className="w-3 h-3 rounded-full bg-emerald-400" />
                  <span className="text-[11px] font-mono text-gray-400 ml-2">xxxxxxxx_canvas_v4.fig</span>
                </div>

                <div className="flex bg-[#EADCCF]/60 p-1 rounded-xl gap-1 text-[10px] font-semibold uppercase">
                  <button
                    onClick={() => setActiveTab('mobile')}
                    className={`px-2.5 py-1 rounded-lg transition-all ${
                      activeTab === 'mobile' ? 'bg-[#2C2523] text-white shadow-sm' : 'text-[#2C2523]'
                    }`}
                  >
                    Mobile UI
                  </button>
                  <button
                    onClick={() => setActiveTab('system')}
                    className={`px-2.5 py-1 rounded-lg transition-all ${
                      activeTab === 'system' ? 'bg-[#2C2523] text-white shadow-sm' : 'text-[#2C2523]'
                    }`}
                  >
                    Design Tokens
                  </button>
                </div>
              </div>

              {/* Main Image Showcase */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-b-2xl bg-[#FDFBF7]">
                <img
                  src="/images/hero.png"
                  alt="Editorial UI Design Showcase"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />

                {/* Overlay Floating Glass Badges */}
                <div className="absolute top-4 left-4 glass-card p-3 rounded-2xl shadow-lg border border-white/60 max-w-[190px]">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-[#F4E8E1] text-[#C58B8B]">
                      <FigmaIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-serif font-bold text-[#2C2523]">Pixel Perfect</p>
                      <p className="text-[10px] text-gray-500 font-medium">Auto-Layout 5.0</p>
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-4 right-4 glass-card p-3 rounded-2xl shadow-lg border border-white/60 max-w-[210px]">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-emerald-100 text-emerald-700">
                      <Star className="w-4 h-4 fill-current" />
                    </div>
                    <div>
                      <p className="text-xs font-serif font-bold text-[#2C2523]">+142% Retention</p>
                      <p className="text-[10px] text-emerald-700 font-medium">Validated by A/B test</p>
                    </div>
                  </div>
                </div>

                {/* Floating Cursor Pointer */}
                <motion.div
                  animate={{ y: [0, -10, 0], x: [0, 5, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute top-1/2 right-12 bg-[#2C2523] text-white text-[11px] font-medium px-3 py-1.5 rounded-full shadow-2xl flex items-center gap-1.5 border border-white/40"
                >
                  <MousePointerClick className="w-3.5 h-3.5 text-[#C59B27]" />
                  <span>XXXXXXXX (Designing)</span>
                </motion.div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
