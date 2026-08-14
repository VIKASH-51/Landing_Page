import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Calendar, CheckCircle2, Sparkles, MessageSquare, Briefcase } from 'lucide-react';

export default function HireMeModal({ isOpen, onClose, onTriggerToast }) {
  if (!isOpen) return null;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'Full Product Design Sprint',
    budget: '$5k - $10k',
    message: '',
    appliedPromo: false
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (onTriggerToast) {
      onTriggerToast({
        type: 'success',
        title: 'DISCOVERY CALL REQUESTED!',
        message: `Thank you ${formData.name}! XXXXXXXX will reach out within 12 hours.`
      });
    }
  };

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

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-[#FDFBF7] max-w-xl w-full rounded-3xl shadow-2xl overflow-hidden border border-[#EADCCF] z-10 my-8"
        >
          {/* Header */}
          <div className="p-6 border-b border-[#EADCCF] bg-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#C59B27]" />
              <h3 className="font-serif font-bold text-2xl text-[#2C2523]">Book a Discovery Call</h3>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full text-gray-400 hover:text-[#2C2523] hover:bg-[#FAF4F0]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 md:p-8">
            {submitted ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="font-serif font-bold text-2xl text-[#2C2523]">Inquiry Received!</h4>
                <p className="text-xs text-gray-600 max-w-xs mx-auto leading-relaxed">
                  Thank you for reaching out, <span className="font-semibold text-[#2C2523]">{formData.name}</span>. I've received your brief for <span className="font-semibold text-[#2C2523]">{formData.service}</span> and will send an invitation link to your email shortly!
                </p>
                <button
                  onClick={onClose}
                  className="mt-4 px-6 py-2.5 bg-[#2C2523] text-white text-xs uppercase tracking-widest font-semibold rounded-xl"
                >
                  Close Window
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#2C2523] mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Sarah Jenkins"
                    className="w-full px-4 py-3 bg-white border border-[#EADCCF] rounded-xl text-xs focus:outline-none focus:border-[#C58B8B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#2C2523] mb-1">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="sarah@yourcompany.com"
                    className="w-full px-4 py-3 bg-white border border-[#EADCCF] rounded-xl text-xs focus:outline-none focus:border-[#C58B8B]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#2C2523] mb-1">
                      Design Service
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-3 py-3 bg-white border border-[#EADCCF] rounded-xl text-xs focus:outline-none focus:border-[#C58B8B] text-[#2C2523]"
                    >
                      <option>Full Product Design Sprint</option>
                      <option>Mobile App UI/UX Redesign</option>
                      <option>Design System & Tokens</option>
                      <option>1-Week UX Strategy Audit</option>
                      <option>Monthly Fractional Retainer</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#2C2523] mb-1">
                      Project Budget
                    </label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full px-3 py-3 bg-white border border-[#EADCCF] rounded-xl text-xs focus:outline-none focus:border-[#C58B8B] text-[#2C2523]"
                    >
                      <option>$3k - $5k</option>
                      <option>$5k - $10k</option>
                      <option>$10k - $25k</option>
                      <option>$25k+</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#2C2523] mb-1">
                    Project Details & Goals
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me a little about your product, timeline, and what success looks like..."
                    className="w-full px-4 py-3 bg-white border border-[#EADCCF] rounded-xl text-xs focus:outline-none focus:border-[#C58B8B]"
                  />
                </div>

                {/* Promo notice */}
                <div className="p-3 bg-[#FAF4F0] rounded-xl border border-[#EADCCF] text-[11px] text-[#2C2523] flex items-center justify-between">
                  <span className="font-medium">✨ Promo Code WELCOME20 or DESIGN20 will automatically apply 20% off!</span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#2C2523] hover:bg-[#1C1817] text-white text-xs font-semibold uppercase tracking-widest rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4 text-[#C59B27]" />
                  Submit Brief & Request Strategy Call
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
