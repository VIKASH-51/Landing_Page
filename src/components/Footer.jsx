import { ArrowUpRight, Heart, Sparkles } from 'lucide-react';
import { DribbbleIcon, FigmaIcon, LinkedinIcon, TwitterIcon, GithubIcon } from './BrandIcons';

export default function Footer({ onOpenHireModal }) {
  return (
    <footer className="bg-[#1C1817] text-[#FDFBF7] pt-20 pb-12 border-t border-[#2C2523] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Footer Top Card CTA */}
        <div className="bg-[#2C2523] rounded-3xl p-8 sm:p-10 border border-white/10 shadow-2xl mb-16 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-semibold tracking-widest text-[#C59B27] block">
              READY TO ELEVATE YOUR PRODUCT?
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold">
              Found a design style you love? Give it a little click.
            </h3>
          </div>
          <button
            onClick={onOpenHireModal}
            className="px-8 py-3.5 bg-[#C58B8B] hover:bg-[#b07878] text-white text-xs uppercase tracking-widest font-semibold rounded-2xl transition-all shadow-lg flex-shrink-0"
          >
            Book Discovery Call
          </button>
        </div>

        {/* Multi-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4 text-left">
            <a href="#" className="font-serif text-3xl font-bold tracking-widest text-white block">
              XXXXXXXX
            </a>
            <p className="font-serif italic text-base text-[#C58B8B]">
              Design Your Experience. Wear Your Story.
            </p>
            <p className="text-xs text-gray-400 leading-relaxed font-sans max-w-sm">
              A studio bringing together fresh UX flows, thoughtful interface styles, and beautiful digital products made to become a seamless part of your user's story.
            </p>

            {/* Social Icons */}
            <div className="pt-4 flex items-center gap-3">
              <a href="https://dribbble.com" target="_blank" rel="noreferrer" className="p-2.5 rounded-full bg-[#2C2523] text-gray-300 hover:text-white hover:bg-[#C58B8B] transition-colors" title="Dribbble">
                <DribbbleIcon className="w-4 h-4" />
              </a>
              <a href="https://figma.com" target="_blank" rel="noreferrer" className="p-2.5 rounded-full bg-[#2C2523] text-gray-300 hover:text-white hover:bg-[#C58B8B] transition-colors" title="Figma Community">
                <FigmaIcon className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-2.5 rounded-full bg-[#2C2523] text-gray-300 hover:text-white hover:bg-[#C58B8B] transition-colors" title="LinkedIn">
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="p-2.5 rounded-full bg-[#2C2523] text-gray-300 hover:text-white hover:bg-[#C58B8B] transition-colors" title="Twitter">
                <TwitterIcon className="w-4 h-4" />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="p-2.5 rounded-full bg-[#2C2523] text-gray-300 hover:text-white hover:bg-[#C58B8B] transition-colors" title="GitHub">
                <GithubIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links Col 1: Services */}
          <div className="md:col-span-2 text-left space-y-3">
            <h4 className="font-serif font-bold text-lg text-white uppercase tracking-wider">Services</h4>
            <ul className="space-y-2 text-xs text-gray-400 font-sans">
              <li><a href="#services" className="hover:text-white transition-colors">Product Strategy</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">UI & Mobile Design</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Motion & Prototypes</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Design Systems</a></li>
              <li><a href="#offer" className="hover:text-white transition-colors">UX Audit Sprint</a></li>
            </ul>
          </div>

          {/* Links Col 2: Resources */}
          <div className="md:col-span-2 text-left space-y-3">
            <h4 className="font-serif font-bold text-lg text-white uppercase tracking-wider">Resources</h4>
            <ul className="space-y-2 text-xs text-gray-400 font-sans">
              <li><a href="#works" className="hover:text-white transition-colors">Selected Case Studies</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Design FAQs</a></li>
              <li><a href="#philosophy" className="hover:text-white transition-colors">Design Tokens Kit</a></li>
              <li><a href="#testimonials" className="hover:text-white transition-colors">Client Reviews</a></li>
              <li><a href="#offer" className="hover:text-white transition-colors">Sprint Pricing</a></li>
            </ul>
          </div>

          {/* Links Col 3: About */}
          <div className="md:col-span-3 text-left space-y-3">
            <h4 className="font-serif font-bold text-lg text-white uppercase tracking-wider">About Studio</h4>
            <ul className="space-y-2 text-xs text-gray-400 font-sans">
              <li><a href="#philosophy" className="hover:text-white transition-colors">Our Philosophy</a></li>
              <li><span className="text-gray-400">San Francisco, CA • Remote Worldwide</span></li>
              <li><a href="mailto:hello@xxxxxxxxdesign.com" className="text-[#C59B27] hover:underline font-mono">hello@xxxxxxxxdesign.com</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 gap-4">
          <p>© 2026 XXXXXXXX. All rights reserved.</p>
          <p className="font-serif italic text-gray-300 flex items-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 text-[#C58B8B] fill-current" /> • Styled by you. ♡
          </p>
        </div>

      </div>
    </footer>
  );
}
