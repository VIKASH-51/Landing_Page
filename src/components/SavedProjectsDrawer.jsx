import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Bookmark, Trash2, ArrowRight, Eye, PhoneCall } from 'lucide-react';

export default function SavedProjectsDrawer({ isOpen, onClose, savedProjects, onRemoveSavedProject, onSelectProject, onOpenHireModal }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        />

        <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-screen max-w-md bg-[#FDFBF7] shadow-2xl flex flex-col justify-between border-l border-[#EADCCF]"
          >
            {/* Header */}
            <div className="p-6 border-b border-[#EADCCF] flex items-center justify-between bg-white">
              <div className="flex items-center gap-3">
                <Bookmark className="w-5 h-5 text-[#C58B8B] fill-[#C58B8B]" />
                <h2 className="text-xl font-serif font-bold text-[#2C2523]">Saved Projects</h2>
                <span className="bg-[#F4E8E1] text-[#2C2523] text-xs font-semibold px-2.5 py-0.5 rounded-full">
                  {savedProjects.length} saved
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-full text-gray-400 hover:text-[#2C2523] hover:bg-[#FAF4F0]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {savedProjects.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-[#FAF4F0] flex items-center justify-center text-[#C58B8B] mb-4">
                    <Bookmark className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-serif font-bold text-[#2C2523]">No saved projects yet</h3>
                  <p className="text-sm text-gray-500 mt-2 max-w-xs leading-relaxed">
                    Click the bookmark icon on any project card to save case studies for your team review.
                  </p>
                  <button
                    onClick={onClose}
                    className="mt-6 px-6 py-2.5 bg-[#2C2523] text-white text-xs tracking-widest uppercase rounded-full"
                  >
                    Browse Works
                  </button>
                </div>
              ) : (
                savedProjects.map((project) => (
                  <div key={project.id} className="bg-white p-4 rounded-2xl border border-[#EADCCF] shadow-sm flex gap-4 items-center">
                    <img src={project.image} alt={project.title} className="w-20 h-20 object-cover rounded-xl border border-[#EADCCF]" />
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-serif font-bold text-[#2C2523] text-base leading-snug">{project.title}</h4>
                          <p className="text-xs text-[#C58B8B] font-semibold mt-0.5">{project.badge}</p>
                        </div>
                        <button
                          onClick={() => onRemoveSavedProject(project.id)}
                          className="text-gray-400 hover:text-red-500 p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <button
                          onClick={() => {
                            onSelectProject(project);
                            onClose();
                          }}
                          className="text-xs text-[#2C2523] font-semibold hover:text-[#C58B8B] flex items-center gap-1"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          View Case Study
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {savedProjects.length > 0 && (
              <div className="p-6 bg-white border-t border-[#EADCCF]">
                <button
                  onClick={() => {
                    onClose();
                    onOpenHireModal();
                  }}
                  className="w-full py-3.5 bg-[#2C2523] text-white text-xs font-semibold uppercase tracking-widest rounded-xl shadow-md flex items-center justify-center gap-2"
                >
                  <PhoneCall className="w-4 h-4 text-[#C59B27]" />
                  Request Proposal For Saved Works
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
