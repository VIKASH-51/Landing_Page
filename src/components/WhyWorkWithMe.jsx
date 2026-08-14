import React from 'react';
import { motion } from 'framer-motion';
import { WHY_WORK } from '../data/designerData';
import { Sparkles, Heart, TrendingUp, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function WhyWorkWithMe() {
  const iconMap = {
    Heart: Heart,
    TrendingUp: TrendingUp,
    Sparkles: Sparkles,
    ShieldCheck: ShieldCheck
  };

  return (
    <section className="py-20 lg:py-28 bg-[#FDFBF7] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#C58B8B] bg-[#FAF4F0] px-3.5 py-1 rounded-full border border-[#EADCCF]">
            DESIGN COLLABORATION
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#2C2523]">
            Why You'll Love Working Here.
          </h2>

          <div className="space-y-1 text-base text-gray-600 font-sans">
            <p className="font-serif italic text-lg text-[#2C2523]">
              I'm not trying to be the biggest agency.
            </p>
            <p className="font-semibold text-[#C58B8B]">
              I'm trying to be the designer you remember.
            </p>
          </div>
        </div>

        {/* 4 Icon Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {WHY_WORK.map((item, index) => {
            const IconComp = iconMap[item.icon] || Sparkles;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-3xl border border-[#EADCCF] shadow-sm hover-lift flex flex-col justify-between text-left space-y-4"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#FAF4F0] border border-[#EADCCF] flex items-center justify-center text-[#C58B8B]">
                  <IconComp className="w-7 h-7" />
                </div>

                <div className="space-y-2">
                  <h3 className="font-serif font-bold text-2xl text-[#2C2523] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#C58B8B] uppercase tracking-wider">
                    {item.sub}
                  </p>
                  <p className="text-xs text-gray-600 leading-relaxed pt-1">
                    {item.text}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#EADCCF]/60 flex items-center gap-1.5 text-[11px] text-[#2C2523] font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#C58B8B]" />
                  <span>Guaranteed Quality</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
