import React from 'react';
import { motion } from 'framer-motion';
import { COLLECTIONS } from '../data/products'; // We will craft our customized collections data
import { ArrowRight, Compass, Palette, Zap, Layers } from 'lucide-react';

export default function DesignServices({ onOpenHireModal }) {
  const servicesList = [
    {
      id: 'strategy',
      title: 'Product Strategy Edit',
      heading: 'Easy Flow.\nEffortless Ways.',
      copy: 'Intuitive enough for the day-one user.\nRobust enough to stay.',
      buttonText: 'Explore Strategy',
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=80',
      icon: Compass,
      tag: 'UX & Architecture'
    },
    {
      id: 'ui',
      title: 'UI & Visual Edit',
      heading: 'Dress Up.\nStand Out.',
      copy: 'A little sparkle. A little flair.\nWalk onto the app screen like you belong there.',
      buttonText: 'Explore UI Design',
      image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1000&q=80',
      icon: Palette,
      tag: 'Pixel Craft'
    },
    {
      id: 'motion',
      title: 'Motion & Prototype Edit',
      heading: 'Simple.\nSophisticated.\nSimply You.',
      copy: "Because elegance doesn't always need to shout.\nSometimes, a fluid micro-interaction simply walks in.",
      buttonText: 'Explore Motion',
      image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=80',
      icon: Zap,
      tag: 'Tactile Physics'
    },
    {
      id: 'systems',
      title: 'Design Systems Edit',
      heading: 'Fresh Components.\nYour Kind of Scale.',
      copy: 'The latest design tokens, handpicked with a little personality.\nBecause following UI guidelines is fun. Scaling them is better.',
      buttonText: 'Explore Systems',
      image: 'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=1000&q=80',
      icon: Layers,
      tag: 'Component Tokens'
    }
  ];

  return (
    <section id="services" className="py-20 lg:py-28 bg-[#FAF4F0] border-t border-[#EADCCF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#C58B8B] bg-white px-3.5 py-1 rounded-full border border-[#EADCCF]">
            DESIGN EXPERTISE
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#2C2523]">
            Curated Design Collections.
          </h2>
          <p className="text-sm text-gray-600 font-sans">
            Every product requires a unique blend of strategic thinking, visual magic, and systemic scaling.
          </p>
        </div>

        {/* 2x2 Visual Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {servicesList.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative rounded-3xl overflow-hidden min-h-[420px] sm:min-h-[460px] shadow-lg flex flex-col justify-end p-8 sm:p-10 border border-[#EADCCF]"
              >
                {/* Background Image */}
                <img
                  src={service.image}
                  alt={service.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1817] via-[#1C1817]/60 to-transparent" />

                {/* Top Tag & Icon */}
                <div className="absolute top-6 left-6 flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-white/90 backdrop-blur-md text-[#2C2523] shadow-md">
                    <IconComponent className="w-5 h-5 text-[#C58B8B]" />
                  </div>
                  <span className="bg-[#2C2523]/80 backdrop-blur-md text-white text-[10px] uppercase font-semibold tracking-wider px-3 py-1.5 rounded-full border border-white/20">
                    {service.tag}
                  </span>
                </div>

                {/* Content */}
                <div className="relative z-10 space-y-4 text-white text-left">
                  <h3 className="font-serif font-bold text-3xl sm:text-4xl leading-tight tracking-wide whitespace-pre-line">
                    {service.heading}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-200 leading-relaxed font-sans max-w-md whitespace-pre-line">
                    {service.copy}
                  </p>

                  <div className="pt-2">
                    <button
                      onClick={onOpenHireModal}
                      className="px-6 py-3 bg-white/95 hover:bg-white text-[#2C2523] text-xs uppercase tracking-widest font-semibold rounded-xl transition-all shadow-md inline-flex items-center gap-2 group-hover:bg-[#C58B8B] group-hover:text-white"
                    >
                      {service.buttonText}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
