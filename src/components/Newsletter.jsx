import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, User, Send, Sparkles, CheckCircle2 } from 'lucide-react';

export default function Newsletter({ onTriggerToast }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;

    setSubmitted(true);
    if (onTriggerToast) {
      onTriggerToast({
        type: 'success',
        title: 'WELCOME TO UX INSIGHTS!',
        message: 'Check your inbox for your 20% discount code DESIGN20 ✨'
      });
    }
  };

  return (
    <section className="py-20 lg:py-24 bg-[#FDFBF7] relative border-t border-[#EADCCF]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <div className="bg-[#FAF4F0] rounded-3xl p-8 sm:p-12 border border-[#EADCCF] shadow-lg space-y-6">
          <div className="w-12 h-12 rounded-full bg-white border border-[#EADCCF] flex items-center justify-center text-[#C58B8B] mx-auto shadow-sm">
            <Mail className="w-6 h-6" />
          </div>

          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#2C2523] leading-tight">
            A Little UX Magic In Your Inbox?
          </h2>

          <div className="space-y-2 text-base text-gray-600 font-sans max-w-xl mx-auto leading-relaxed">
            <p className="font-serif italic text-lg text-[#2C2523]">
              Don't worry.
            </p>
            <p>
              We're not going to fill your inbox with boring corporate emails.
            </p>
            <p className="font-medium text-[#2C2523]">
              Just new UX case studies, fresh UI design systems, styling ideas, special offers, and the occasional—
            </p>
            <p className="font-serif italic text-lg text-[#C58B8B] font-semibold">
              "Okay, you definitely need this design tip."
            </p>
          </div>

          {/* Form */}
          {submitted ? (
            <div className="p-6 bg-white rounded-2xl border border-[#EADCCF] max-w-md mx-auto space-y-2">
              <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
              <h3 className="font-serif font-bold text-xl text-[#2C2523]">You're on the VIP Design List!</h3>
              <p className="text-xs text-gray-500">
                Thank you, {name || 'friend'}! We just sent your 20% discount code <span className="font-bold text-[#2C2523]">DESIGN20</span> to your inbox.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-3">
              <div className="relative">
                <User className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name (Optional)"
                  className="w-full pl-11 pr-4 py-3 bg-white border border-[#EADCCF] rounded-2xl text-xs focus:outline-none focus:border-[#C58B8B] text-[#2C2523]"
                />
              </div>

              <div className="relative">
                <Mail className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full pl-11 pr-4 py-3 bg-white border border-[#EADCCF] rounded-2xl text-xs focus:outline-none focus:border-[#C58B8B] text-[#2C2523]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-[#2C2523] hover:bg-[#1C1817] text-white text-xs uppercase tracking-widest font-semibold rounded-2xl transition-all shadow-md flex items-center justify-center gap-2"
              >
                Keep Me Posted
                <Send className="w-4 h-4 text-[#C59B27]" />
              </button>
            </form>
          )}

          <p className="text-xs font-serif italic text-gray-500 pt-2">
            Come for the design. Stay for the little surprises. ♡
          </p>
        </div>

      </div>
    </section>
  );
}
