import React, { useState, useEffect } from 'react';
import { Film, Menu, X, Volume2, VolumeX, Sparkles, BookOpen, ShoppingBag, MessageSquare, Play, Clapperboard, HelpCircle } from 'lucide-react';

interface HeaderProps {
  activePage: string;
  onSelectPage: (page: string) => void;
  onOpenStore: () => void;
  isAudioPlaying: boolean;
  toggleAudio: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activePage,
  onSelectPage,
  onOpenStore,
  isAudioPlaying,
  toggleAudio,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', name: 'Home' },
    { id: 'about-book', name: 'About Book' },
    { id: 'meet-author', name: 'Author' },
    { id: 'trailers', name: '4K Trailers', badge: 'NEW' },
    { id: 'ai-studio', name: 'AI Studio', badge: 'PRO' },
    { id: 'gallery', name: 'Gallery' },
    { id: 'store', name: 'Store & Offers' },
    { id: 'faq', name: 'FAQ & Contact' },
  ];

  const handleNavClick = (pageId: string) => {
    onSelectPage(pageId);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#050507]/95 backdrop-blur-md border-b border-[#D4AF37]/30 py-3 shadow-2xl'
          : 'bg-[#050507]/80 backdrop-blur-sm border-b border-white/10 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 group text-left focus:outline-none"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D4AF37] via-[#AA771C] to-[#050507] p-[1px] shadow-lg group-hover:shadow-[#D4AF37]/40 transition-all">
            <div className="w-full h-full bg-[#0a0a0d] rounded-xl flex items-center justify-center">
              <Film className="w-5 h-5 text-[#D4AF37] group-hover:rotate-12 transition-transform duration-300" />
            </div>
          </div>
          <div>
            <div className="font-serif-luxury font-bold text-base sm:text-lg tracking-widest text-white group-hover:text-[#D4AF37] transition-colors flex items-center gap-1.5">
              STORYFRAME <span className="gold-gradient-text text-xs sm:text-sm">STUDIOS</span>
            </div>
            <p className="text-[9px] sm:text-[10px] tracking-widest text-gray-400 uppercase font-sans">
              Cinematic Publishing & 4K Trailers
            </p>
          </div>
        </button>

        {/* Desktop Navigation Pages Bar */}
        <nav className="hidden lg:flex items-center gap-1 bg-black/40 border border-white/10 p-1.5 rounded-full">
          {navLinks.map((link) => {
            const isActive = activePage === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`relative px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                  isActive
                    ? 'gold-gradient-bg text-black font-bold shadow-md shadow-[#D4AF37]/20 scale-105'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <span>{link.name}</span>
                {link.badge && (
                  <span className={`px-1.5 py-0.2 text-[8px] font-extrabold rounded-full ${
                    isActive ? 'bg-black text-[#D4AF37]' : 'bg-[#D4AF37] text-black'
                  }`}>
                    {link.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Action Controls */}
        <div className="hidden md:flex items-center gap-3">
          {/* Audio toggle button */}
          <button
            onClick={toggleAudio}
            title={isAudioPlaying ? 'Mute Ambient Score' : 'Play Ambient Score'}
            className="p-2.5 rounded-full bg-white/5 hover:bg-[#D4AF37]/10 border border-white/10 hover:border-[#D4AF37]/40 text-gray-300 hover:text-[#D4AF37] transition-all"
          >
            {isAudioPlaying ? <Volume2 className="w-4 h-4 text-[#D4AF37] animate-pulse" /> : <VolumeX className="w-4 h-4 text-gray-400" />}
          </button>

          {/* Direct 4K Trailers Button */}
          <button
            onClick={() => handleNavClick('trailers')}
            className={`flex items-center gap-2 px-4 py-2 rounded-full border text-xs uppercase tracking-wider font-semibold transition-all ${
              activePage === 'trailers'
                ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#D4AF37]'
                : 'bg-white/5 hover:bg-white/10 border-[#D4AF37]/40 text-white hover:border-[#D4AF37]'
            }`}
          >
            <Play className="w-3.5 h-3.5 text-[#D4AF37] fill-[#D4AF37]" />
            <span>4K Trailers</span>
          </button>

          {/* Buy Now Button */}
          <button
            onClick={() => {
              handleNavClick('store');
              onOpenStore();
            }}
            className="flex items-center gap-2 px-4 py-2 rounded-full gold-gradient-bg hover:opacity-95 text-black font-bold text-xs uppercase tracking-wider transition-all shadow-lg hover:shadow-[#D4AF37]/30"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-black" />
            <span>Buy Now</span>
          </button>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={toggleAudio}
            className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-300"
          >
            {isAudioPlaying ? <Volume2 className="w-4 h-4 text-[#D4AF37]" /> : <VolumeX className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-white/5 border border-white/10 text-white hover:text-[#D4AF37]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Page Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0a0a0d]/98 backdrop-blur-xl border-b border-[#D4AF37]/30 px-6 py-6 animate-fadeIn">
          <div className="flex flex-col gap-2">
            <p className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold mb-1">
              Select Page:
            </p>
            {navLinks.map((link) => {
              const isActive = activePage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm uppercase tracking-widest transition-all flex items-center justify-between ${
                    isActive
                      ? 'gold-gradient-bg text-black font-bold shadow-md'
                      : 'bg-white/5 text-gray-200 hover:bg-white/10 border border-white/5'
                  }`}
                >
                  <span>{link.name}</span>
                  {link.badge && (
                    <span className="px-2 py-0.5 rounded text-[9px] font-extrabold bg-[#D4AF37] text-black">
                      {link.badge}
                    </span>
                  )}
                </button>
              );
            })}

            <div className="flex flex-col gap-2 pt-4 border-t border-white/10 mt-2">
              <button
                onClick={() => handleNavClick('trailers')}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-white/10 border border-[#D4AF37]/50 text-white text-xs uppercase tracking-widest font-bold"
              >
                <Play className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
                Explore 4K Video Trailers
              </button>
              <button
                onClick={() => {
                  handleNavClick('store');
                  onOpenStore();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl gold-gradient-bg text-black font-bold text-xs uppercase tracking-widest shadow-lg"
              >
                <ShoppingBag className="w-4 h-4 text-black" />
                Purchase Book & Collector Box
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
