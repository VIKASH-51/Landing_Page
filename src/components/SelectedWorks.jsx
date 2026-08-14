import React from 'react';
import { motion } from 'framer-motion';
import { PROJECTS } from '../data/designerData';
import { Bookmark, ArrowRight, Eye, Sparkles, Star, Layers } from 'lucide-react';

export default function SelectedWorks({ onSelectProject, savedProjects, onToggleSaveProject }) {
  return (
    <section id="works" className="py-20 lg:py-28 bg-[#FDFBF7] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF4F0] border border-[#EADCCF] text-xs font-semibold uppercase tracking-wider text-[#2C2523]">
            <Sparkles className="w-3.5 h-3.5 text-[#C59B27]" />
            JUST SHIPPED
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#2C2523]">
            Fresh In.<br />
            <span className="italic text-[#C58B8B] font-normal">Ready To Win.</span>
          </h2>

          <div className="space-y-2 text-base text-gray-600 font-sans leading-relaxed">
            <p className="font-serif italic text-lg text-[#2C2523]">
              New designs have arrived, and honestly?
            </p>
            <p className="font-medium text-[#2C2523]">
              We think your product and user retention are going to be very happy about it.
            </p>
            <p className="text-sm text-gray-600">
              From effortless everyday mobile apps to design systems that know exactly how to make an entrance, discover the latest additions to my collection.
            </p>
            <p className="text-xs uppercase tracking-widest font-semibold text-[#C58B8B] pt-1">
              See it. Love it. Test it. Repeat.
            </p>
          </div>
        </div>

        {/* 4 Project Showcase Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {PROJECTS.map((project, index) => {
            const isSaved = savedProjects.some((p) => p.id === project.id);
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative bg-white rounded-3xl overflow-hidden border border-[#EADCCF] shadow-sm hover-lift flex flex-col justify-between"
              >
                {/* Top Image Container */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#FAF4F0]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Overlay Gradient on Hover */}
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                    <button
                      onClick={() => onSelectProject(project)}
                      className="px-5 py-2.5 bg-white/95 text-[#2C2523] text-xs font-semibold uppercase tracking-wider rounded-xl shadow-lg flex items-center gap-1.5 hover:bg-white transition-colors"
                    >
                      <Eye className="w-4 h-4 text-[#C58B8B]" />
                      Quick Case Study
                    </button>
                  </div>

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="bg-[#2C2523] text-white text-[10px] uppercase font-semibold tracking-wider px-3 py-1 rounded-full shadow-md">
                      {project.badge}
                    </span>
                    <span className="bg-white/90 backdrop-blur-md text-[#2C2523] text-[10px] uppercase font-semibold tracking-wider px-3 py-1 rounded-full border border-[#EADCCF]">
                      {project.category}
                    </span>
                  </div>

                  {/* Bookmark Toggle Button */}
                  <button
                    onClick={() => onToggleSaveProject(project)}
                    className={`absolute top-4 right-4 p-2.5 rounded-full backdrop-blur-md transition-all shadow-md ${
                      isSaved
                        ? 'bg-[#F4E8E1] text-[#C58B8B] border border-[#C58B8B]'
                        : 'bg-white/80 text-gray-600 hover:text-[#C58B8B] hover:bg-white'
                    }`}
                    title={isSaved ? 'Remove from saved' : 'Save project'}
                  >
                    <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                  </button>
                </div>

                {/* Card Body */}
                <div className="p-6 lg:p-8 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-serif font-bold text-2xl text-[#2C2523] group-hover:text-[#C58B8B] transition-colors leading-tight">
                          {project.title}
                        </h3>
                        <p className="text-xs text-[#C58B8B] font-semibold tracking-wider uppercase mt-1">
                          {project.subtitle}
                        </p>
                      </div>
                      <span className="text-xs font-mono font-medium text-gray-400">{project.year}</span>
                    </div>

                    <p className="text-xs text-gray-600 leading-relaxed mt-3">
                      {project.summary}
                    </p>
                  </div>

                  {/* Metrics & Action Bar */}
                  <div className="pt-4 border-t border-[#EADCCF]/80 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span>{project.metrics}</span>
                    </div>

                    <button
                      onClick={() => onSelectProject(project)}
                      className="text-xs font-semibold uppercase tracking-wider text-[#2C2523] group-hover:text-[#C58B8B] flex items-center gap-1 transition-colors"
                    >
                      Read Case Study
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA Button */}
        <div className="mt-12 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#FAF4F0] hover:bg-[#EADCCF] text-[#2C2523] border border-[#EADCCF] text-xs uppercase tracking-widest font-semibold rounded-2xl transition-all"
          >
            Explore All Case Studies & Prototypes
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
}
