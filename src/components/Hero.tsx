import React from 'react';
import { Play, ShoppingBag, BookOpen, Star, Award, Eye, Film, Sparkles, ShieldCheck } from 'lucide-react';
import { Book3DViewer } from './Book3DViewer';

interface HeroProps {
  onOpenTrailer: () => void;
  onOpenStore: () => void;
  onOpenSample: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenTrailer, onOpenStore, onOpenSample }) => {
  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
      {/* Dark Ambient Background Gradient & Particles Simulation */}
      <div className="absolute inset-0 bg-[#050507] z-0" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-gradient-to-tr from-[#D4AF37]/15 via-[#AA771C]/5 to-transparent blur-[140px] rounded-full pointer-events-none" />
      
      {/* Decorative Grid Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headline & Value Proposition */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#121218] border border-[#D4AF37]/30 shadow-lg">
              <Award className="w-4 h-4 text-[#D4AF37]" />
              <span className="text-xs uppercase tracking-widest text-gray-200 font-medium">
                Official Release by <span className="gold-gradient-text font-bold">Harun Automate</span>
              </span>
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            </div>

            {/* Main Headline */}
            <h1 className="font-serif-luxury text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-[1.1]">
              WHERE LITERARY GENIUS MEETS{' '}
              <span className="gold-gradient-text block mt-2">HOLLYWOOD CINEMATICS</span>
            </h1>

            {/* Supporting Description */}
            <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0 font-sans">
              Welcome to <strong className="text-white">StoryFrame Studios</strong>. Step inside a world where masterwork storytelling transcends the page with 3D interactive book experiences, 4K movie-grade trailers, and bespoke author promotion packages.
            </p>

            {/* Key Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onOpenTrailer}
                className="flex items-center gap-3 px-7 py-3.5 rounded-full gold-gradient-bg text-black font-bold text-xs uppercase tracking-widest hover:opacity-95 transition-all shadow-xl hover:shadow-[#D4AF37]/40 group"
              >
                <Play className="w-4 h-4 fill-black text-black group-hover:scale-125 transition-transform" />
                Watch Book Trailer
              </button>

              <button
                onClick={onOpenStore}
                className="flex items-center gap-3 px-7 py-3.5 rounded-full bg-white/5 hover:bg-white/10 border border-[#D4AF37]/40 text-white font-semibold text-xs uppercase tracking-widest hover:border-[#D4AF37] transition-all"
              >
                <ShoppingBag className="w-4 h-4 text-[#D4AF37]" />
                Buy Book Now
              </button>

              <button
                onClick={onOpenSample}
                className="flex items-center gap-2 px-5 py-3.5 rounded-full bg-transparent hover:bg-white/5 text-gray-300 hover:text-white text-xs uppercase tracking-widest transition-all"
              >
                <BookOpen className="w-4 h-4 text-[#D4AF37]" />
                Free Sample
              </button>
            </div>

            {/* Social Proof & Badges */}
            <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start gap-1 text-[#D4AF37]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#D4AF37]" />
                  ))}
                </div>
                <p className="text-xs font-bold text-white mt-1">4.9/5 Rating</p>
                <p className="text-[10px] text-gray-400">Over 50K+ Readers</p>
              </div>

              <div className="text-center lg:text-left border-x border-white/10 px-2">
                <div className="flex items-center justify-center lg:justify-start gap-1.5 text-white font-bold">
                  <Film className="w-4 h-4 text-[#D4AF37]" />
                  <span>1.2M+</span>
                </div>
                <p className="text-xs font-bold text-white mt-1">Trailer Views</p>
                <p className="text-[10px] text-gray-400">Global Audience</p>
              </div>

              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start gap-1 text-[#D4AF37]">
                  <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                  <span className="text-xs font-bold text-white">Verified</span>
                </div>
                <p className="text-xs font-bold text-white mt-1">Bestseller</p>
                <p className="text-[10px] text-gray-400">Collector's Choice</p>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive 3D Book Mockup */}
          <div className="lg:col-span-5 flex justify-center">
            <Book3DViewer onOpenSample={onOpenSample} onOpenStore={onOpenStore} />
          </div>

        </div>
      </div>
    </section>
  );
};
