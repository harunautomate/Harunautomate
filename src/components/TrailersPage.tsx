import React, { useState } from 'react';
import { Play, Sparkles, Film, Youtube, Search, ArrowLeft, ShoppingBag, Clapperboard, CheckCircle2, Share2, Flame, Info } from 'lucide-react';
import { viralTrailers, trailerCategories, TrailerItem } from '../data/trailersConfig';

interface TrailersPageProps {
  onBackToHome: () => void;
  onOpenStore: () => void;
}

export const TrailersPage: React.FC<TrailersPageProps> = ({ onBackToHome, onOpenStore }) => {
  const [selectedTrailerId, setSelectedTrailerId] = useState<string>("Way9Dexny3w");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [customYoutubeUrl, setCustomYoutubeUrl] = useState<string>("");
  const [copiedLink, setCopiedLink] = useState(false);

  const filteredTrailers = viralTrailers.filter((trailer) => {
    const matchesCategory = activeCategory === "All" || trailer.category === activeCategory;
    const matchesSearch =
      trailer.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      trailer.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      trailer.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const currentTrailer = viralTrailers.find((t) => t.youtubeId === selectedTrailerId) || viralTrailers[0];

  // Helper to extract YouTube ID
  const extractYoutubeId = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|shorts\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? match[2] : null;
  };

  const handleApplyCustomUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const id = extractYoutubeId(customYoutubeUrl) || (customYoutubeUrl.trim().length === 11 ? customYoutubeUrl.trim() : null);
    if (id) {
      setSelectedTrailerId(id);
      setCustomYoutubeUrl("");
    } else {
      alert("Please enter a valid YouTube Video URL or 11-character Video ID.");
    }
  };

  const handleShareTrailer = () => {
    navigator.clipboard.writeText(`https://www.youtube.com/watch?v=${selectedTrailerId}`);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <div className="min-h-screen bg-[#050507] text-white pt-24 pb-20 px-4 sm:px-6 lg:px-8 animate-fadeIn">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Navigation Breadcrumb & Page Title */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <button
              onClick={onBackToHome}
              className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-gray-300 hover:text-[#D4AF37] transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </button>
            <div className="h-4 w-[1px] bg-white/20 hidden sm:block" />
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <Film className="w-4 h-4 text-[#D4AF37]" />
              <span className="text-[#D4AF37] font-semibold">StoryFrame Cinema</span>
              <span>/</span>
              <span className="text-white">Viral Trailers Hub</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenStore}
              className="flex items-center gap-2 px-5 py-2 rounded-full gold-gradient-bg text-black font-bold text-xs uppercase tracking-wider hover:opacity-95 shadow-lg shadow-[#D4AF37]/20 transition-all"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Buy Book & Packages</span>
            </button>
            <a
              href="mailto:harunautomate@gmail.com?subject=Book%20Trailer%20Production%20Inquiry"
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-[#D4AF37]/40 text-xs font-medium text-white transition-all"
            >
              <Clapperboard className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Order Custom Trailer</span>
            </a>
          </div>
        </div>

        {/* Page Hero Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" /> 4K Ultra HD Trailer Showcase
          </div>
          <h1 className="font-serif-luxury text-3xl sm:text-5xl font-bold tracking-tight text-white">
            CINEMATIC TRAILER & <span className="gold-gradient-text">VIRAL HUB</span>
          </h1>
          <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
            Experience high-octane 4K book teasers, sci-fi concepts, and viral blockbuster trailers curated exclusively for StoryFrame Studios.
          </p>
        </div>

        {/* Main Embedded 4K Player Stage */}
        <div className="bg-[#0c0c12] border border-[#D4AF37]/30 rounded-2xl overflow-hidden shadow-2xl p-2 sm:p-4 space-y-4">
          
          <div className="relative aspect-video w-full bg-black rounded-xl overflow-hidden shadow-2xl border border-white/10">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${selectedTrailerId}?autoplay=1&rel=0&modestbranding=1&controls=1`}
              title={currentTrailer.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="w-full h-full border-0"
            />

            {/* Subtitles Overlay */}
            <div className="absolute bottom-4 inset-x-0 text-center z-10 px-4 pointer-events-none hidden sm:block">
              <span className="inline-block bg-black/85 text-[#F3E5AB] font-serif px-5 py-2 rounded-xl text-xs sm:text-sm tracking-wide border border-[#D4AF37]/30 max-w-2xl shadow-2xl backdrop-blur-md">
                {currentTrailer.subtitle}
              </span>
            </div>
          </div>

          {/* Active Trailer Info Bar */}
          <div className="p-3 sm:p-4 bg-[#12121b] rounded-xl border border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/30">
                  {currentTrailer.tag}
                </span>
                <span className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-white/10 text-gray-300">
                  {currentTrailer.duration}
                </span>
                <span className="text-xs text-gray-400">Category: {currentTrailer.category}</span>
              </div>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-white">
                {currentTrailer.title}
              </h2>
              {currentTrailer.description && (
                <p className="text-xs text-gray-400 max-w-3xl leading-relaxed">
                  {currentTrailer.description}
                </p>
              )}
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={handleShareTrailer}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs text-gray-200 font-medium transition-all"
              >
                {copiedLink ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4 text-[#D4AF37]" />}
                <span>{copiedLink ? 'Link Copied!' : 'Share Trailer'}</span>
              </button>
            </div>
          </div>

        </div>

        {/* Filter Controls & Search */}
        <div className="bg-[#0a0a0f] border border-white/10 rounded-2xl p-4 sm:p-6 space-y-4">
          
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            
            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              <Flame className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest shrink-0 mr-1">
                Filter:
              </span>
              {trailerCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                    activeCategory === cat
                      ? 'gold-gradient-bg text-black font-bold shadow-md scale-105'
                      : 'bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Box */}
            <div className="relative w-full lg:w-64">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search trailers..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-black/70 border border-white/15 text-white text-xs placeholder:text-gray-500 focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

          </div>

          {/* Grid of Viral Trailers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 pt-2">
            {filteredTrailers.map((trailer) => {
              const isSelected = selectedTrailerId === trailer.youtubeId;
              const thumbnailUrl = `https://img.youtube.com/vi/${trailer.youtubeId}/hqdefault.jpg`;

              return (
                <div
                  key={trailer.id}
                  onClick={() => setSelectedTrailerId(trailer.youtubeId)}
                  className={`group relative rounded-2xl overflow-hidden cursor-pointer transition-all border ${
                    isSelected
                      ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]/50 scale-[1.02] shadow-xl bg-[#14141e]'
                      : 'border-white/10 hover:border-[#D4AF37]/60 bg-[#0c0c12]'
                  }`}
                >
                  {/* Thumbnail Container */}
                  <div className="aspect-video w-full relative overflow-hidden bg-black">
                    <img
                      src={thumbnailUrl}
                      alt={trailer.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-85 group-hover:opacity-100"
                    />
                    
                    {/* Hover Play Glow */}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-10 h-10 rounded-full gold-gradient-bg flex items-center justify-center text-black shadow-xl">
                        <Play className="w-5 h-5 fill-black text-black translate-x-0.5" />
                      </div>
                    </div>

                    {/* Tag Badge */}
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-black/80 text-[#D4AF37] border border-[#D4AF37]/40 backdrop-blur-md">
                      {trailer.tag}
                    </span>

                    {/* Duration Badge */}
                    <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded text-[9px] font-mono bg-black/80 text-white">
                      {trailer.duration}
                    </span>
                  </div>

                  {/* Title & Category Info */}
                  <div className="p-3.5 space-y-1">
                    <h3 className="font-serif text-sm font-bold text-white line-clamp-1 group-hover:text-[#D4AF37] transition-colors">
                      {trailer.title}
                    </h3>
                    <p className="text-xs text-gray-400 line-clamp-1">
                      {trailer.category}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Custom YouTube URL Loader Form */}
          <div className="pt-4 border-t border-white/10">
            <form onSubmit={handleApplyCustomUrl} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 bg-black/50 p-3.5 rounded-xl border border-white/10">
              <div className="flex items-center gap-2 shrink-0">
                <Youtube className="w-5 h-5 text-red-500" />
                <span className="text-xs font-semibold text-gray-200">Play Custom YouTube Video:</span>
              </div>
              <input
                type="text"
                value={customYoutubeUrl}
                onChange={(e) => setCustomYoutubeUrl(e.target.value)}
                placeholder="Paste any YouTube video link or ID (e.g. https://www.youtube.com/watch?v=...)"
                className="flex-1 px-3.5 py-2 rounded-lg bg-black/80 border border-white/15 text-white text-xs placeholder:text-gray-500 focus:outline-none focus:border-[#D4AF37]"
              />
              <button
                type="submit"
                className="px-5 py-2 rounded-lg gold-gradient-bg text-black font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-all shrink-0"
              >
                Load & Play
              </button>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
};
