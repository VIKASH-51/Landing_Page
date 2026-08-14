import { X, Star, CheckCircle, ArrowRight, Sparkles, Layers, ShieldCheck } from 'lucide-react';
import { FigmaIcon } from './BrandIcons';

export default function CaseStudyModal({ project, isOpen, onClose, onOpenHireModal }) {
  if (!isOpen || !project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-[#FDFBF7] max-w-4xl w-full rounded-3xl shadow-2xl overflow-hidden border border-[#EADCCF] z-10 my-8 max-h-[90vh] flex flex-col"
        >
          {/* Top Bar with Close */}
          <div className="p-6 border-b border-[#EADCCF] bg-white flex items-center justify-between sticky top-0 z-20">
            <div className="flex items-center gap-3">
              <span className="bg-[#2C2523] text-white text-[10px] uppercase font-semibold px-3 py-1 rounded-full">
                {project.badge}
              </span>
              <span className="text-xs text-[#C58B8B] font-semibold tracking-wider uppercase">
                {project.subtitle}
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full text-gray-400 hover:text-[#2C2523] hover:bg-[#FAF4F0] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Scrollable Body */}
          <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8">
            
            {/* Title & Metrics */}
            <div className="space-y-3">
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#2C2523]">
                {project.title}
              </h2>
              <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-800 border border-emerald-200 px-4 py-1.5 rounded-full text-xs font-semibold">
                <Star className="w-4 h-4 text-emerald-600 fill-current" />
                <span>Impact Metric: {project.metrics}</span>
              </div>
            </div>

            {/* Showcase Images Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl overflow-hidden border border-[#EADCCF] aspect-[4/3] bg-gray-100 shadow-sm">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
              </div>
              <div className="rounded-2xl overflow-hidden border border-[#EADCCF] aspect-[4/3] bg-gray-100 shadow-sm">
                <img src={project.secondaryImage || project.image} alt="Detail Preview" className="w-full h-full object-cover" />
              </div>
            </div>

            {/* Challenge & Solution Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-[#EADCCF] space-y-2">
                <span className="text-[10px] uppercase font-bold text-rose-500 tracking-wider">THE UX CHALLENGE</span>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-sans">
                  {project.challenge}
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-[#EADCCF] space-y-2">
                <span className="text-[10px] uppercase font-bold text-emerald-600 tracking-wider">THE DESIGN SOLUTION</span>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-sans">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Deliverables Checklist */}
            <div className="bg-[#FAF4F0] p-6 rounded-2xl border border-[#EADCCF] space-y-3">
              <h4 className="font-serif font-bold text-lg text-[#2C2523]">Project Deliverables</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.deliverables.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs font-medium text-[#2C2523]">
                    <CheckCircle className="w-4 h-4 text-[#C58B8B]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Modal Sticky Footer CTA */}
          <div className="p-6 bg-white border-t border-[#EADCCF] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#2C2523]">Need a similar design for your product?</p>
              <p className="text-[11px] text-gray-500">Book a 20-min strategy call to discuss your roadmap.</p>
            </div>

            <button
              onClick={() => {
                onClose();
                onOpenHireModal();
              }}
              className="w-full sm:w-auto px-6 py-3 bg-[#2C2523] hover:bg-[#1C1817] text-white text-xs uppercase tracking-widest font-semibold rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
            >
              Book Sprint For Similar Project
              <ArrowRight className="w-4 h-4 text-[#C59B27]" />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
