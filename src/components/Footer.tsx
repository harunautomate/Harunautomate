import React from 'react';
import { Film, Mail, Phone, Heart, Sparkles, ArrowUp } from 'lucide-react';

interface FooterProps {
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPrivacy, onOpenTerms }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#040406] text-gray-400 border-t border-white/10 pt-16 pb-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          
          {/* Brand Info (Cols 1-2) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#D4AF37] via-[#AA771C] to-[#050507] p-[1px]">
                <div className="w-full h-full bg-[#0a0a0d] rounded-lg flex items-center justify-center">
                  <Film className="w-5 h-5 text-[#D4AF37]" />
                </div>
              </div>
              <div className="font-serif-luxury font-bold text-lg text-white tracking-widest">
                STORYFRAME <span className="gold-gradient-text text-sm">STUDIOS</span>
              </div>
            </div>

            <p className="text-xs text-gray-300 leading-relaxed font-sans max-w-sm">
              The official house of cinematic books, 3D interactive literary releases, 4K movie trailers, and author promotion services founded by <strong className="text-white">Harun Automate</strong>.
            </p>

            <div className="pt-2 space-y-2 text-xs text-gray-400 font-mono">
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#D4AF37]" />
                <a href="mailto:harunautomate@gmail.com" className="hover:text-white transition-colors">
                  harunautomate@gmail.com
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400" />
                <a href="https://wa.me/2348101628877" className="hover:text-white transition-colors">
                  +2348101628877 (WhatsApp)
                </a>
              </p>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="font-serif-luxury font-bold text-sm text-white uppercase tracking-wider mb-4 border-b border-white/10 pb-2">
              QUICK NAVIGATION
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#hero" className="hover:text-[#D4AF37] transition-colors">Home & 3D Mockup</a></li>
              <li><a href="#about-book" className="hover:text-[#D4AF37] transition-colors">About The Book</a></li>
              <li><a href="#meet-author" className="hover:text-[#D4AF37] transition-colors">Meet Author Harun</a></li>
              <li><a href="#testimonials" className="hover:text-[#D4AF37] transition-colors">Praise & Reviews</a></li>
              <li><a href="#gallery" className="hover:text-[#D4AF37] transition-colors">Visual Gallery</a></li>
              <li><a href="#purchase" className="hover:text-[#D4AF37] transition-colors">Store & Packages</a></li>
            </ul>
          </div>

          {/* Offerings & Formats */}
          <div>
            <h4 className="font-serif-luxury font-bold text-sm text-white uppercase tracking-wider mb-4 border-b border-white/10 pb-2">
              STORE CATALOG
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#purchase" className="hover:text-[#D4AF37] transition-colors">Hardcover Collector Set ($49)</a></li>
              <li><a href="#purchase" className="hover:text-[#D4AF37] transition-colors">Signed Paperback Edition ($24)</a></li>
              <li><a href="#purchase" className="hover:text-[#D4AF37] transition-colors">Deluxe E-Book ($9.99)</a></li>
              <li><a href="#purchase" className="hover:text-[#D4AF37] transition-colors">Indie Trailer Package ($299)</a></li>
              <li><a href="#purchase" className="hover:text-[#D4AF37] transition-colors">Hollywood 4K Trailer ($799)</a></li>
              <li><a href="#purchase" className="hover:text-[#D4AF37] transition-colors">Book Launch Press Blitz ($199)</a></li>
            </ul>
          </div>

          {/* Official Social Links */}
          <div>
            <h4 className="font-serif-luxury font-bold text-sm text-white uppercase tracking-wider mb-4 border-b border-white/10 pb-2">
              CONNECT & FOLLOW
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="https://x.com/StoryFrameAutomate" target="_blank" rel="noopener noreferrer" className="hover:text-[#D4AF37] transition-colors">
                  X / Twitter: @StoryFrameAutomate
                </a>
              </li>
              <li>
                <a href="https://youtube.com/@StoryFrameAutomate" target="_blank" rel="noopener noreferrer" className="hover:text-[#D4AF37] transition-colors">
                  YouTube: StoryFrame Studios
                </a>
              </li>
              <li>
                <a href="https://instagram.com/StoryFrameAutomate" target="_blank" rel="noopener noreferrer" className="hover:text-[#D4AF37] transition-colors">
                  Instagram: @StoryFrameAutomate
                </a>
              </li>
              <li>
                <a href="https://wa.me/2348101628877" target="_blank" rel="noopener noreferrer" className="hover:text-[#D4AF37] transition-colors">
                  WhatsApp: +2348101628877
                </a>
              </li>
              <li>
                <a href="mailto:harunautomate@gmail.com" className="hover:text-[#D4AF37] transition-colors font-mono">
                  harunautomate@gmail.com
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar & Copyright */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          
          <div className="flex flex-wrap items-center gap-4 text-gray-500">
            <p>© 2026 StoryFrame Studios (StoryFrameAutomate). All Rights Reserved.</p>
            <button onClick={onOpenPrivacy} className="hover:text-[#D4AF37] transition-colors">
              Privacy Policy
            </button>
            <span>•</span>
            <button onClick={onOpenTerms} className="hover:text-[#D4AF37] transition-colors">
              Terms & Conditions
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[10px] text-gray-500 uppercase tracking-widest">
              Executive Director: <strong className="text-gray-300">Harun Automate</strong>
            </span>

            <button
              onClick={scrollToTop}
              title="Scroll to top"
              className="p-2 rounded-full bg-white/5 hover:bg-[#D4AF37]/20 border border-white/10 text-white transition-all"
            >
              <ArrowUp className="w-4 h-4 text-[#D4AF37]" />
            </button>
          </div>

        </div>

      </div>
    </footer>
  );
};
