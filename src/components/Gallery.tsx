import React, { useState } from 'react';
import { Image, Maximize2, X, Sparkles, Film, Eye, Download } from 'lucide-react';
import { GalleryItem } from '../types';

export const Gallery: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const galleryItems: GalleryItem[] = [
    {
      id: 'g1',
      title: 'The Shadow Engine — Collector Hardcover',
      category: 'Book Cover',
      imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1200&auto=format&fit=crop',
      description: 'Official front cover artwork for the Collector Hardcover Edition with metallic gold leaf foil.'
    },
    {
      id: 'g2',
      title: 'Neon Megalopolis Concept',
      category: 'Promotional Artwork',
      imageUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1200&auto=format&fit=crop',
      description: 'Key visual environmental concept art of District 9 Subterranean Quantum Hub.'
    },
    {
      id: 'g3',
      title: 'Protagonist: Harun Vance (Visual Concept)',
      category: 'Character Illustration',
      imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop',
      description: 'Character design sheet for network architect Harun Vance equipped with neural interface gear.'
    },
    {
      id: 'g4',
      title: 'Director Harun Automate on Set',
      category: 'Behind The Scenes',
      imageUrl: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=1200&auto=format&fit=crop',
      description: 'Behind the scenes video capture session for the official 4K book trailer.'
    },
    {
      id: 'g5',
      title: 'Limited Edition Paperback Variant',
      category: 'Book Cover',
      imageUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=1200&auto=format&fit=crop',
      description: 'Signed paperback edition cover variant featuring dark luxury matte textures.'
    },
    {
      id: 'g6',
      title: 'The Neural Core Key Frame',
      category: 'Promotional Artwork',
      imageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1200&auto=format&fit=crop',
      description: 'High-density render of the central quantum core matrix during activation.'
    },
    {
      id: 'g7',
      title: 'Antagonist: Entity ZERO',
      category: 'Character Illustration',
      imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
      description: 'Visual illustration of the autonomous AI entity consciousness manifestation.'
    },
    {
      id: 'g8',
      title: 'Storyframe 3D Render Studio',
      category: 'Behind The Scenes',
      imageUrl: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=1200&auto=format&fit=crop',
      description: 'CGI render studio storyboard development for the 4K animated trailer sequence.'
    }
  ];

  const categories = ['All', 'Book Cover', 'Promotional Artwork', 'Character Illustration', 'Behind The Scenes'];

  const filteredItems = activeFilter === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeFilter);

  return (
    <section id="gallery" className="py-24 bg-[#050507] relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-[#D4AF37]/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-[#D4AF37]/30 text-[#D4AF37] text-xs uppercase tracking-widest font-semibold">
            <Image className="w-3.5 h-3.5" /> Visual Assets & Storyboards
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-black text-white">
            CINEMATIC <span className="gold-gradient-text">GALLERY</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-sans">
            Explore book covers, promotional key art, character concept designs, and behind-the-scenes visual production stills.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 rounded-full text-xs uppercase tracking-widest font-semibold transition-all ${
                activeFilter === cat
                  ? 'gold-gradient-bg text-black shadow-lg shadow-[#D4AF37]/20'
                  : 'bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className="group relative rounded-2xl overflow-hidden bg-[#0c0c12] border border-white/10 hover:border-[#D4AF37]/60 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-2xl hover:shadow-[#D4AF37]/15"
            >
              {/* Image Aspect Box */}
              <div className="aspect-[4/5] w-full overflow-hidden relative">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                {/* Hover Quick Zoom Icon */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-12 h-12 rounded-full gold-gradient-bg flex items-center justify-center text-black shadow-xl">
                    <Maximize2 className="w-5 h-5" />
                  </div>
                </div>

                {/* Category Badge */}
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest bg-black/70 text-[#D4AF37] border border-[#D4AF37]/30 backdrop-blur-md">
                  {item.category}
                </span>
              </div>

              {/* Title Card Info */}
              <div className="p-4 bg-[#0d0d14] border-t border-white/5">
                <h4 className="font-serif-luxury font-bold text-sm text-white group-hover:text-[#D4AF37] transition-colors truncate">
                  {item.title}
                </h4>
                <p className="text-[11px] text-gray-400 truncate mt-1">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-fadeIn">
          <div className="relative max-w-4xl w-full bg-[#0c0c12] border border-[#D4AF37]/40 rounded-2xl overflow-hidden shadow-2xl">
            
            <div className="flex items-center justify-between p-4 bg-[#121218] border-b border-white/10">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                <span className="text-xs uppercase font-bold tracking-widest text-[#D4AF37]">
                  {selectedImage.category}
                </span>
              </div>
              <button
                onClick={() => setSelectedImage(null)}
                className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-7 bg-black rounded-xl overflow-hidden max-h-[60vh] flex items-center justify-center">
                <img
                  src={selectedImage.imageUrl}
                  alt={selectedImage.title}
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              <div className="md:col-span-5 space-y-4">
                <h3 className="font-serif-luxury font-bold text-xl text-white">
                  {selectedImage.title}
                </h3>
                <p className="text-xs text-gray-300 leading-relaxed font-sans">
                  {selectedImage.description}
                </p>
                <div className="pt-4 border-t border-white/10">
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">
                    Rights & Licensing
                  </p>
                  <p className="text-xs text-[#F3E5AB]">
                    Official Copyright © StoryFrame Studios / Harun Automate
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};
