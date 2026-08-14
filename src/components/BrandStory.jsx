import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart, CheckCircle2, ArrowRight } from 'lucide-react';

export default function BrandStory() {
  return (
    <section id="philosophy" className="py-20 lg:py-28 bg-[#FAF4F0] relative overflow-hidden border-y border-[#EADCCF]">
      {/* Background Subtle Pattern */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Image & Atelier Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/5] hover-lift">
              <img
                src="/images/brand_story.png"
                alt="Design Atelier Studio"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C2523]/80 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                <span className="text-[10px] uppercase font-semibold tracking-widest text-[#C59B27] mb-1">
                  DESIGN STUDIO PHILOSOPHY
                </span>
                <h3 className="font-serif text-2xl font-bold leading-tight">
                  Crafting Digital Experiences That Connect.
                </h3>
              </div>
            </div>
            {/* Floating Decorative Quote Badge */}
            <div className="absolute -bottom-6 -right-6 glass-card p-5 rounded-2xl shadow-xl max-w-xs border border-white/80 hidden sm:block">
              <p className="font-serif italic text-sm text-[#2C2523]">
                "Design isn't just how it looks; it's how effortlessly it guides your thoughts."
              </p>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#C58B8B] mt-2">— XXXXXXXX</p>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#EADCCF] text-xs font-semibold uppercase tracking-wider text-[#2C2523]">
              <Sparkles className="w-3.5 h-3.5 text-[#C58B8B]" />
              MY DESIGN PHILOSOPHY
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#2C2523] leading-tight">
              We're New Here.<br />
              <span className="italic text-[#C58B8B] font-normal">
                But We've Been Dreaming About This For A While.
              </span>
            </h2>

            <div className="space-y-4 text-base text-gray-600 leading-relaxed font-sans">
              <p className="font-serif italic text-xl text-[#2C2523]">
                Every big story starts somewhere.
              </p>
              <p className="font-medium text-[#2C2523] text-lg">
                Ours started with a simple idea—
              </p>
              <p className="text-lg italic text-[#C58B8B] font-serif">
                Why should using digital products feel so confusing or ordinary?
              </p>
              <p>
                So I created a design space filled with intuitive interfaces that make users feel good, navigate effortlessly, and most importantly, feel like themselves.
              </p>
              <p>
                Whether it's an iOS app or a complex SaaS dashboard, every component in my design system has been chosen with care.
              </p>
              <p className="font-semibold text-[#2C2523]">
                No bloated UI elements just for the sake of filling space.
              </p>
              <p className="text-[#C58B8B] font-serif italic text-lg">
                If we don't love it, it doesn't make the layout.
              </p>
            </div>

            {/* Closing Lines & Highlights */}
            <div className="pt-6 border-t border-[#EADCCF] grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 bg-white/70 rounded-2xl border border-[#EADCCF] text-center">
                <span className="font-serif font-bold text-xl text-[#2C2523] block">Small Details.</span>
                <span className="text-[11px] text-gray-500 font-medium uppercase tracking-wider">Obsessive Polish</span>
              </div>
              <div className="p-4 bg-white/70 rounded-2xl border border-[#EADCCF] text-center">
                <span className="font-serif font-bold text-xl text-[#C58B8B] block">Big Impact.</span>
                <span className="text-[11px] text-gray-500 font-medium uppercase tracking-wider">Measurable Growth</span>
              </div>
              <div className="p-4 bg-white/70 rounded-2xl border border-[#EADCCF] text-center">
                <span className="font-serif font-bold text-xl text-[#2C2523] block">Beautiful Interfaces.</span>
                <span className="text-[11px] text-gray-500 font-medium uppercase tracking-wider">Human Centered</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
