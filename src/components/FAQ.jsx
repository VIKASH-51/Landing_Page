import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DESIGNER_FAQS } from '../data/designerData';
import { ChevronDown, HelpCircle, Sparkles } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section id="faq" className="py-20 lg:py-28 bg-[#FAF4F0] relative border-t border-[#EADCCF]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#EADCCF] text-xs font-semibold uppercase tracking-wider text-[#2C2523]">
            <HelpCircle className="w-3.5 h-3.5 text-[#C58B8B]" />
            FREQUENTLY ASKED QUESTIONS
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#2C2523]">
            Everything You Need To Know.
          </h2>
          <p className="text-sm text-gray-600 font-sans">
            Transparent answers about design sprints, Figma handoffs, pricing, and process.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {DESIGNER_FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-white rounded-2xl border border-[#EADCCF] overflow-hidden shadow-sm transition-all"
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full p-6 text-left flex justify-between items-center gap-4 hover:bg-[#FAF4F0]/60 transition-colors"
                >
                  <span className="font-serif font-bold text-lg sm:text-xl text-[#2C2523] leading-snug">
                    {faq.question}
                  </span>
                  <div className={`p-2 rounded-full bg-[#FAF4F0] text-[#2C2523] transition-transform duration-300 ${isOpen ? 'rotate-180 bg-[#2C2523] text-white' : ''}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 text-xs sm:text-sm text-gray-600 leading-relaxed font-sans border-t border-[#EADCCF]/40 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
