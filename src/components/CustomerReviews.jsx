import React from 'react';
import { motion } from 'framer-motion';
import { CLIENT_REVIEWS } from '../data/designerData';
import { Star, Quote, Sparkles, CheckCircle2 } from 'lucide-react';

export default function CustomerReviews() {
  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-[#FAF4F0] relative border-t border-[#EADCCF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#C58B8B] bg-white px-3.5 py-1 rounded-full border border-[#EADCCF]">
            CLIENT RECOMENDATIONS
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#2C2523]">
            Love Looks Better<br />
            <span className="italic text-[#C58B8B] font-normal">When It's Shared.</span>
          </h2>
        </div>

        {/* 3 Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CLIENT_REVIEWS.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl border border-[#EADCCF] shadow-sm hover-lift flex flex-col justify-between text-left space-y-6"
            >
              <div>
                {/* Star Rating */}
                <div className="flex items-center gap-1 text-amber-400 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                {/* Quote Icon & Text */}
                <Quote className="w-8 h-8 text-[#F4E8E1] mb-2" />
                
                <p className="font-serif text-lg text-[#2C2523] leading-relaxed italic">
                  "{review.quote}"
                </p>
              </div>

              {/* Author & Verified Badge */}
              <div className="pt-4 border-t border-[#EADCCF]/80 flex items-center justify-between">
                <div>
                  <h4 className="font-serif font-bold text-base text-[#2C2523]">{review.author}</h4>
                  <p className="text-xs text-[#C58B8B] font-medium">{review.role}</p>
                </div>
                <div className="flex items-center gap-1 text-[10px] text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 font-semibold">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  Verified Client
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
