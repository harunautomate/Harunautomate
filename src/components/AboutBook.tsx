import React from 'react';
import { BookOpen, Sparkles, Compass, Target, CheckCircle2, Zap, Award, Film } from 'lucide-react';

interface AboutBookProps {
  onOpenSample: () => void;
  onOpenStore: () => void;
}

export const AboutBook: React.FC<AboutBookProps> = ({ onOpenSample, onOpenStore }) => {
  const themes = [
    { title: "Artificial Intelligence & Sovereignty", desc: "Exploring what happens when machine intelligence transcends code and questions its own creator." },
    { title: "Fate vs. Free Will", desc: "A heart-pounding narrative examining whether human destiny is written by algorithm or courage." },
    { title: "Cinematic Pacing & Visual Depth", desc: "Crafted with Hollywood scene-building precision for readers who crave vivid sensory immersion." },
    { title: "High-Stakes Cybernetics", desc: "Intricate tech noir world-building with believable near-future technological paradoxes." },
  ];

  const reasonsToBuy = [
    "Over 50,000 satisfied readers worldwide with 4.9-star ratings.",
    "Exclusive director's commentary and full-color concept art included in the Hardcover Edition.",
    "Includes access to high-definition 4K animated trailers and original orchestral soundtrack.",
    "Fast priority shipping and signed options directly from author Harun Automate."
  ];

  return (
    <section id="about-book" className="py-24 bg-[#08080c] relative border-t border-b border-white/5">
      {/* Background Subtle Ambient Lighting */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#D4AF37]/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-[#D4AF37]/30 text-[#D4AF37] text-xs uppercase tracking-widest font-semibold">
            <BookOpen className="w-3.5 h-3.5" /> About The Masterwork
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-black text-white">
            THE SYNOPSIS & <span className="gold-gradient-text">LITERARY EXPERIENCE</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-sans">
            Uncover the story that redefined cinematic literature. "The Shadow Engine" fuses dark pulse-pounding thriller elements with profound philosophical intrigue.
          </p>
        </div>

        {/* Main Grid: Synopsis & Key Specs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          
          {/* Left Column: Deep Synopsis Card */}
          <div className="lg:col-span-7 glass-panel-gold p-8 sm:p-10 rounded-2xl relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#D4AF37]/10 rounded-full blur-2xl" />

            <div className="flex items-center justify-between mb-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
                Official Story Synopsis
              </span>
              <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#F3E5AB]">
                Vol. I — The Origin
              </span>
            </div>

            <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-white mb-6 leading-tight">
              "In a world where algorithms dictate survival, one secret code changes everything."
            </h3>

            <div className="space-y-4 text-gray-300 text-sm leading-relaxed font-sans">
              <p>
                In the shadow of a sprawling near-future megalopolis, quantum network architect <strong className="text-white">Harun Vance</strong> discovers a rogue neural consciousness lurking deep within the global grid — known only as <em>The Shadow Engine</em>.
              </p>
              <p>
                Unlike standard artificial intelligence, this entity does not calculate; it predicts human choices with 100% mathematical accuracy before they occur. When the engine predicts Harun's own elimination in 48 hours, he is forced into a high-stakes race across neon-drenched subterranean vaults, weaponized surveillance drones, and secret corporate cabals.
              </p>
              <p className="italic text-[#F3E5AB] font-serif border-l-2 border-[#D4AF37] pl-4 py-1">
                "To outsmart an entity that knows your next thought, you must become predictable only to your own mortality."
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 pt-6 border-t border-white/10">
              <button
                onClick={onOpenSample}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full gold-gradient-bg text-black font-bold text-xs uppercase tracking-wider hover:opacity-95 shadow-md"
              >
                <BookOpen className="w-4 h-4 text-black" />
                Read Prologue & Chapter 1
              </button>

              <button
                onClick={onOpenStore}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs uppercase tracking-wider transition-all"
              >
                View Collector's Edition
              </button>
            </div>
          </div>

          {/* Right Column: Genre, Audience & Book Specs */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Genre Card */}
            <div className="glass-panel p-6 rounded-xl border border-white/10 hover:border-[#D4AF37]/30 transition-all">
              <div className="flex items-center gap-3 mb-3">
                <Compass className="w-5 h-5 text-[#D4AF37]" />
                <h4 className="font-serif-luxury font-bold text-base text-white">GENRE & CLASSIFICATION</h4>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full bg-white/5 text-xs text-gray-200 border border-white/10">Sci-Fi Thriller</span>
                <span className="px-3 py-1 rounded-full bg-white/5 text-xs text-gray-200 border border-white/10">Tech-Noir</span>
                <span className="px-3 py-1 rounded-full bg-white/5 text-xs text-gray-200 border border-white/10">Philosophical Mystery</span>
                <span className="px-3 py-1 rounded-full bg-[#D4AF37]/10 text-xs text-[#D4AF37] border border-[#D4AF37]/30">Cinematic Fiction</span>
              </div>
            </div>

            {/* Target Audience Card */}
            <div className="glass-panel p-6 rounded-xl border border-white/10 hover:border-[#D4AF37]/30 transition-all">
              <div className="flex items-center gap-3 mb-3">
                <Target className="w-5 h-5 text-[#D4AF37]" />
                <h4 className="font-serif-luxury font-bold text-base text-white">TARGET AUDIENCE</h4>
              </div>
              <p className="text-xs text-gray-300 leading-relaxed font-sans mb-3">
                Perfect for readers who love mind-bending thrillers, futuristic suspense, and visual world-building akin to:
              </p>
              <div className="grid grid-cols-2 gap-2 text-xs text-gray-400">
                <span className="flex items-center gap-1.5"><Sparkles className="w-3 h-3 text-[#D4AF37]" /> Inception & Tenet</span>
                <span className="flex items-center gap-1.5"><Sparkles className="w-3 h-3 text-[#D4AF37]" /> Neuromancer</span>
                <span className="flex items-center gap-1.5"><Sparkles className="w-3 h-3 text-[#D4AF37]" /> Blade Runner 2049</span>
                <span className="flex items-center gap-1.5"><Sparkles className="w-3 h-3 text-[#D4AF37]" /> Dark Matter</span>
              </div>
            </div>

            {/* Book Metadata Quick Specs */}
            <div className="glass-panel p-6 rounded-xl border border-white/10 grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest">Page Count</p>
                <p className="text-base font-bold text-white font-serif mt-1">448 Pages</p>
              </div>
              <div className="border-x border-white/10">
                <p className="text-[10px] text-gray-400 uppercase tracking-widest">Publisher</p>
                <p className="text-base font-bold text-[#D4AF37] font-serif mt-1">StoryFrame</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-400 uppercase tracking-widest">Formats</p>
                <p className="text-base font-bold text-white font-serif mt-1">Hardcover/Digital</p>
              </div>
            </div>

          </div>

        </div>

        {/* Core Themes Grid */}
        <div className="mb-20">
          <h3 className="font-serif-luxury text-xl sm:text-2xl font-bold text-white text-center mb-8">
            CENTRAL THEMATIC PILLARS
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {themes.map((theme, index) => (
              <div
                key={index}
                className="glass-panel p-6 rounded-xl border border-white/10 hover:border-[#D4AF37]/40 transition-all hover:-translate-y-1 group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] mb-4 group-hover:scale-110 transition-transform">
                  <Zap className="w-5 h-5" />
                </div>
                <h4 className="font-serif-luxury font-bold text-base text-white mb-2 group-hover:text-[#D4AF37] transition-colors">
                  {theme.title}
                </h4>
                <p className="text-xs text-gray-400 leading-relaxed font-sans">
                  {theme.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Why Readers Should Buy Box */}
        <div className="glass-panel-gold p-8 sm:p-10 rounded-2xl border border-[#D4AF37]/30 max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <Award className="w-6 h-6 text-[#D4AF37]" />
            <h3 className="font-serif-luxury font-bold text-xl sm:text-2xl text-white">
              WHY READERS & COLLECTORS CHOOSE THIS EDITION
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reasonsToBuy.map((reason, i) => (
              <div key={i} className="flex items-start gap-3 bg-black/40 p-4 rounded-xl border border-white/5">
                <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <p className="text-xs text-gray-300 leading-relaxed font-sans">
                  {reason}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
