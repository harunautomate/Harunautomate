import React from 'react';
import { UserCheck, Award, Film, BookOpen, Star, Mail, Globe, ExternalLink, Sparkles, CheckCircle2 } from 'lucide-react';

export const AuthorSection: React.FC = () => {
  const achievements = [
    { label: "Bestselling Author", desc: "#1 National Bestseller in Sci-Fi Thriller & Tech Fiction" },
    { label: "Film & Trailer Director", desc: "Over 50+ cinematic book trailers created for international authors" },
    { label: "StoryFrame Founder", desc: "Pioneered interactive 3D book releases & high-impact book trailers" },
    { label: "Global Readership", desc: "Translated across 12 countries with 50,000+ active readers" },
  ];

  const socialLinks = [
    { name: "Email Harun", url: "mailto:harunautomate@gmail.com", icon: "✉️", label: "harunautomate@gmail.com" },
    { name: "WhatsApp Direct", url: "https://wa.me/2348101628877?text=Hello%20Harun%20Automate%2C%20I%20saw%20StoryFrame%20Studios", icon: "💬", label: "+2348101628877" },
    { name: "X (Twitter)", url: "https://x.com/StoryFrameAutomate", icon: "𝕏", label: "@StoryFrameAutomate" },
    { name: "YouTube Channel", url: "https://youtube.com/@StoryFrameAutomate", icon: "▶️", label: "StoryFrame Studios" },
    { name: "Instagram", url: "https://instagram.com/StoryFrameAutomate", icon: "📷", label: "@StoryFrameAutomate" },
    { name: "IMDb Profile", url: "https://imdb.com", icon: "🎬", label: "Harun Automate (Director)" },
  ];

  return (
    <section id="meet-author" className="py-24 bg-[#050507] relative overflow-hidden">
      {/* Glow Background */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-[#D4AF37]/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-[#D4AF37]/30 text-[#D4AF37] text-xs uppercase tracking-widest font-semibold">
            <UserCheck className="w-3.5 h-3.5" /> Meet The Creator & Director
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-black text-white">
            HARUN <span className="gold-gradient-text">AUTOMATE</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-sans">
            Author, Film Producer, & Founder of StoryFrame Studios
          </p>
        </div>

        {/* Main Grid: Portrait & Bio */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          {/* Left Column: Author Portrait & Emblem */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative max-w-sm w-full">
              {/* Outer Golden Glow Border */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-[#D4AF37] via-[#AA771C] to-transparent opacity-75 blur-md" />
              
              <div className="relative rounded-2xl overflow-hidden bg-[#0a0a0d] border border-[#D4AF37]/40 shadow-2xl group">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop"
                  alt="Harun Automate Portrait"
                  className="w-full aspect-[4/5] object-cover filter contrast-110 brightness-95 group-hover:scale-105 transition-transform duration-700"
                />

                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />

                <div className="absolute bottom-6 inset-x-6 text-center">
                  <span className="inline-block px-3 py-1 rounded-full bg-black/80 border border-[#D4AF37]/40 text-xs font-serif text-[#D4AF37] mb-2 backdrop-blur-md">
                    Founder & Visionary
                  </span>
                  <h3 className="font-serif-luxury text-xl font-bold text-white">
                    HARUN AUTOMATE
                  </h3>
                  <p className="text-[11px] text-gray-300">Username: @StoryFrameAutomate</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Detailed Biography & Director Statement */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="glass-panel-gold p-8 rounded-2xl border border-[#D4AF37]/30 space-y-6">
              
              <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                <Film className="w-6 h-6 text-[#D4AF37]" />
                <h3 className="font-serif-luxury text-xl font-bold text-white">
                  DIRECTOR'S STATEMENT & BIOGRAPHY
                </h3>
              </div>

              <div className="space-y-4 text-gray-300 text-sm leading-relaxed font-sans">
                <p>
                  <strong className="text-white">Harun Automate</strong> is an acclaimed fiction writer, cinematic director, and pioneer in digital media production. Driven by a passion for high-concept thrillers and immersive visual storytelling, he established <strong className="text-white">StoryFrame Studios</strong> to bridge the gap between literature and Hollywood cinema.
                </p>
                <p>
                  With a background in quantum software architecture and visual effects, Harun crafts narratives that interrogate the boundary between artificial intelligence, human emotion, and cosmic fate.
                </p>
                <p className="italic text-[#F3E5AB] font-serif border-l-2 border-[#D4AF37] pl-4 py-1">
                  "Every book deserves a movie-grade entrance. At StoryFrame Studios, we don't just print stories; we build cinematic worlds that reverberate long after the last line."
                </p>
              </div>

              {/* Achievements Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10">
                {achievements.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 bg-black/40 p-3.5 rounded-xl border border-white/5">
                    <Award className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">{item.label}</h4>
                      <p className="text-[11px] text-gray-400 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

            </div>

            {/* Social Links Bar */}
            <div className="glass-panel p-6 rounded-2xl border border-white/10">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">
                OFFICIAL CONNECT & SOCIAL DIRECTORY
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {socialLinks.map((link, i) => (
                  <a
                    key={i}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 p-2.5 rounded-xl bg-white/5 hover:bg-[#D4AF37]/15 border border-white/10 hover:border-[#D4AF37]/50 text-xs text-gray-200 hover:text-white transition-all group"
                  >
                    <span className="text-sm">{link.icon}</span>
                    <div className="truncate">
                      <p className="font-semibold truncate text-[11px] text-white group-hover:text-[#D4AF37]">{link.name}</p>
                      <p className="text-[9px] text-gray-400 truncate">{link.label}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
