import React, { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle2, Award } from 'lucide-react';
import { Testimonial } from '../types';

export const Testimonials: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'critics' | 'readers'>('all');
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials: Testimonial[] = [
    {
      id: '1',
      author: 'Jonathan Sterling',
      role: 'Executive Film Producer & Director',
      company: 'Apex World Cinema',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
      quote: 'The Shadow Engine is pure cinematic adrenaline. Harun Automate writes scenes with such vivid spatial layout and visual velocity that reading it feels like sitting in an IMAX premiere.',
      rating: 5,
      highlightText: 'Pure Cinematic Adrenaline'
    },
    {
      id: '2',
      author: 'Dr. Elena Rostova',
      role: 'Literary Editor & Senior Critic',
      company: 'International Sci-Fi Journal',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop',
      quote: 'Rarely does a tech-thriller balance intellectual AI philosophy with breathless pulse-pounding action so flawlessly. StoryFrame Studios has set a new benchmark for author branding.',
      rating: 5,
      highlightText: 'A New Benchmark'
    },
    {
      id: '3',
      author: 'Marcus Vance',
      role: 'Bestselling Thriller Author',
      company: 'Chronicle Books',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop',
      quote: 'I commissioned StoryFrame Studios to produce the 4K book trailer for my novel. Views exploded by 400% in the first week, and pre-orders hit #1 on Amazon within 72 hours.',
      rating: 5,
      highlightText: 'Pre-Orders Hit #1'
    },
    {
      id: '4',
      author: 'Sophia Chen',
      role: 'Avid Sci-Fi Collector & Verified Buyer',
      company: 'Goodreads Top Reviewer',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop',
      quote: 'The Hardcover Box Set is a physical work of art. Gold foil embossed spine, high-density pages, and signed commentary by Harun. Worth every single penny!',
      rating: 5,
      highlightText: 'A Physical Work of Art'
    },
    {
      id: '5',
      author: 'David K. Lawson',
      role: 'Independent Film Composer',
      company: 'Studio Soundworks',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=200&auto=format&fit=crop',
      quote: 'The orchestral score provided alongside the trailer package is feature-film standard. Harun Automate understands visual pacing like a seasoned Hollywood director.',
      rating: 5,
      highlightText: 'Feature-Film Standard'
    }
  ];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-24 bg-[#08080c] relative border-t border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-[#D4AF37]/30 text-[#D4AF37] text-xs uppercase tracking-widest font-semibold">
            <Star className="w-3.5 h-3.5 fill-[#D4AF37]" /> Critical Acclaim & Praise
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-black text-white">
            TESTIMONIALS & <span className="gold-gradient-text">REVIEWS</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-sans">
            Hear what Hollywood directors, literary critics, and thousands of enthusiastic readers have to say about StoryFrame Studios.
          </p>
        </div>

        {/* Featured Testimonial Spotlight Slider */}
        <div className="relative max-w-4xl mx-auto mb-16">
          <div className="glass-panel-gold p-8 sm:p-12 rounded-3xl border border-[#D4AF37]/30 relative overflow-hidden shadow-2xl">
            <Quote className="absolute top-6 right-6 w-20 h-20 text-[#D4AF37]/10 pointer-events-none" />

            <div className="flex items-center gap-1 text-[#D4AF37] mb-6">
              {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-[#D4AF37]" />
              ))}
              <span className="ml-2 text-xs font-bold text-white uppercase tracking-wider">
                {testimonials[currentIndex].highlightText}
              </span>
            </div>

            <p className="font-serif italic text-lg sm:text-xl text-gray-100 leading-relaxed mb-8">
              "{testimonials[currentIndex].quote}"
            </p>

            <div className="flex items-center justify-between border-t border-white/10 pt-6">
              <div className="flex items-center gap-4">
                <img
                  src={testimonials[currentIndex].avatar}
                  alt={testimonials[currentIndex].author}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#D4AF37]"
                />
                <div>
                  <h4 className="font-serif-luxury font-bold text-base text-white">
                    {testimonials[currentIndex].author}
                  </h4>
                  <p className="text-xs text-[#D4AF37]">
                    {testimonials[currentIndex].role} — <span className="text-gray-400">{testimonials[currentIndex].company}</span>
                  </p>
                </div>
              </div>

              {/* Slider Arrows */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  className="p-2.5 rounded-full bg-white/5 hover:bg-[#D4AF37]/20 border border-white/10 text-white transition-all"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNext}
                  className="p-2.5 rounded-full bg-white/5 hover:bg-[#D4AF37]/20 border border-white/10 text-white transition-all"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Responsive Grid of All Reviews */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.slice(0, 3).map((item) => (
            <div
              key={item.id}
              className="glass-panel p-6 rounded-2xl border border-white/10 hover:border-[#D4AF37]/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 text-[#D4AF37] mb-3">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#D4AF37]" />
                  ))}
                </div>
                <p className="text-xs text-gray-300 italic mb-4 leading-relaxed font-serif">
                  "{item.quote}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <img
                  src={item.avatar}
                  alt={item.author}
                  className="w-9 h-9 rounded-full object-cover border border-[#D4AF37]/50"
                />
                <div>
                  <h5 className="font-serif-luxury font-bold text-xs text-white">{item.author}</h5>
                  <p className="text-[10px] text-gray-400 truncate">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
