import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Sparkles, FolderKanban, PhoneCall, Bookmark } from 'lucide-react';

export default function Navbar({ onOpenHireModal, savedProjectsCount, onOpenSavedProjects }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Selected Works', href: '#works' },
    { name: 'Services', href: '#services' },
    { name: 'Philosophy', href: '#philosophy' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <>
      {/* Top Status Bar */}
      <div className="bg-[#1C1817] text-[#FAF4F0] text-xs py-2 px-4 text-center font-medium flex items-center justify-center gap-2 tracking-wide">
        <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <span>Available for Q3 UI/UX Design Sprints & Product Retainers</span>
        <span className="hidden sm:inline-block opacity-40">•</span>
        <a href="#offer" className="hidden sm:inline-flex items-center gap-1 text-[#C59B27] hover:underline font-semibold">
          Get 20% Off UX Audit <ArrowUpRight className="w-3 h-3" />
        </a>
      </div>

      {/* Sticky Main Navigation */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled ? 'glass-nav py-3 border-b border-[#EADCCF]/80 shadow-sm' : 'bg-[#FDFBF7] py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <span className="font-serif text-2xl sm:text-3xl font-bold tracking-widest text-[#2C2523] group-hover:text-[#C58B8B] transition-colors">
              XXXXXXXX
            </span>
            <span className="text-[10px] font-semibold tracking-widest uppercase px-2 py-0.5 rounded-full bg-[#F4E8E1] text-[#2C2523] border border-[#EADCCF]">
              UI/UX
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-8 text-xs uppercase tracking-widest font-semibold text-[#2C2523]">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-[#C58B8B] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#C58B8B] hover:after:w-full after:transition-all"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-3">
            {/* Saved Projects Bookmark Button */}
            <button
              onClick={onOpenSavedProjects}
              className="relative p-2.5 rounded-xl border border-[#EADCCF] bg-white text-[#2C2523] hover:border-[#C58B8B] hover:bg-[#FAF4F0] transition-colors"
              title="View Bookmarked Works"
            >
              <Bookmark className="w-4 h-4" />
              {savedProjectsCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#C58B8B] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {savedProjectsCount}
                </span>
              )}
            </button>

            {/* Hire Me CTA Button */}
            <button
              onClick={onOpenHireModal}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-[#2C2523] hover:bg-[#1C1817] text-white text-xs font-semibold uppercase tracking-widest rounded-xl transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C59B27]" />
              Book a Call
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-2.5 rounded-xl border border-[#EADCCF] bg-white text-[#2C2523]"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden md:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute inset-y-0 right-0 max-w-xs w-full bg-[#FDFBF7] shadow-2xl p-6 flex flex-col justify-between border-l border-[#EADCCF]"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#EADCCF]">
                  <span className="font-serif text-2xl font-bold tracking-widest text-[#2C2523]">XXXXXXXX</span>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 rounded-full text-gray-400 hover:text-[#2C2523]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="mt-8 space-y-4">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block text-lg font-serif font-medium text-[#2C2523] hover:text-[#C58B8B] transition-colors py-2 border-b border-[#EADCCF]/40"
                    >
                      {link.name}
                    </a>
                  ))}
                </div>
              </div>

              <div className="space-y-3 pt-6 border-t border-[#EADCCF]">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenHireModal();
                  }}
                  className="w-full py-3 bg-[#2C2523] text-white text-xs font-semibold uppercase tracking-widest rounded-xl shadow-md flex items-center justify-center gap-2"
                >
                  <PhoneCall className="w-4 h-4" />
                  Book a Discovery Call
                </button>
                <p className="text-[11px] text-center text-gray-500">
                  hello@xxxxxxxxdesign.com • San Francisco, CA
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
