import React, { useState } from 'react';
import { X, Play, Sparkles, Film, Youtube, Search, Clapperboard, CheckCircle2 } from 'lucide-react';
import { viralTrailers, trailerCategories, TrailerItem } from '../data/trailersConfig';

interface TrailerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenStore: () => void;
  onOpenFullTrailersPage?: () => void;
}

export const TrailerModal: React.FC<TrailerModalProps> = ({
  isOpen,
  onClose,
  onOpenStore,
  onOpenFullTrailersPage,
}) => {
  const [selectedTrailerId, setSelectedTrailerId] = useState<string>("Way9Dexny3w");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [customYoutubeUrl, setCustomYoutubeUrl] = useState<string>("");

  if (!isOpen) return null;

  const filteredTrailers = viralTrailers.filter((trailer) => {
    const matchesCategory = activeCategory === "All" || trailer.category === activeCategory;
    const matchesSearch =
      trailer.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      trailer.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      trailer.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const currentTrailer = viralTrailers.find((t) => t.youtubeId === selectedTrailerId) || viralTrailers[0];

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

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/95 backdrop-blur-xl animate-fadeIn">
      <div className="relative w-full max-w-6xl bg-[#0c0c12] border border-[#D4AF37]/40 rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[95vh]">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#121218] border-b border-white/10 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full gold-gradient-bg flex items-center justify-center text-black font-bold">
              <Film className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif-luxury font-bold text-base sm:text-lg text-white flex items-center gap-2">
                VIRAL TRAILER & CINEMATIC HUB
              </h3>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest">
                Curated 4K YouTube Blockbuster & Book Trailers • StoryFrame Cinema
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {onOpenFullTrailersPage && (
              <button
                onClick={() => {
                  onClose();
                  onOpenFullTrailersPage();
                }}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 text-[#D4AF37] border border-[#D4AF37]/40 text-xs font-semibold"
              >
                Open Full Page
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Real Embedded YouTube Video Player Display Area */}
        <div className="relative aspect-video bg-black w-full overflow-hidden shrink-0">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${selectedTrailerId}?autoplay=1&rel=0&modestbranding=1&controls=1`}
            title={currentTrailer.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="w-full h-full border-0"
          />

          {/* Subtitles / Quote Overlay */}
          <div className="absolute bottom-3 inset-x-0 text-center z-10 px-4 pointer-events-none hidden sm:block">
            <span className="inline-block bg-black/85 text-[#F3E5AB] font-serif px-4 py-1.5 rounded-xl text-xs sm:text-sm tracking-wide border border-[#D4AF37]/30 max-w-2xl shadow-2xl backdrop-blur-md">
              {currentTrailer.subtitle}
            </span>
          </div>
        </div>

        {/* Trailer Selection Gallery & Controls Section */}
        <div className="p-4 sm:p-5 bg-[#0a0a0f] space-y-4 border-t border-white/10 overflow-y-auto flex-1">
          
          {/* Top Bar: Categories, Search, and Buy CTAs */}
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 pb-3 border-b border-white/10">
            
            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {trailerCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap transition-all ${
                    activeCategory === cat
                      ? 'gold-gradient-bg text-black font-bold shadow-md'
                      : 'bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Box & Custom URL Form */}
            <div className="flex items-center gap-2">
              <div className="relative flex-1 sm:w-48">
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search trailers..."
                  className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-black/60 border border-white/15 text-white text-xs placeholder:text-gray-500 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <button
                onClick={() => {
                  onClose();
                  onOpenStore();
                }}
                className="px-4 py-1.5 rounded-full gold-gradient-bg text-black font-bold text-xs uppercase tracking-wider hover:opacity-95 shadow-md whitespace-nowrap"
              >
                Buy Book
              </button>
            </div>

          </div>

          {/* Grid of Real YouTube Viral Trailers from dynamic configuration */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {filteredTrailers.map((trailer) => {
              const isSelected = selectedTrailerId === trailer.youtubeId;
              const thumbnailUrl = `https://img.youtube.com/vi/${trailer.youtubeId}/mqdefault.jpg`;

              return (
                <div
                  key={trailer.id}
                  onClick={() => setSelectedTrailerId(trailer.youtubeId)}
                  className={`group relative rounded-xl overflow-hidden cursor-pointer transition-all border ${
                    isSelected
                      ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]/50 scale-105 shadow-xl bg-[#161622]'
                      : 'border-white/10 hover:border-[#D4AF37]/50 bg-[#0c0c12]'
                  }`}
                >
                  {/* Thumbnail */}
                  <div className="aspect-video w-full relative overflow-hidden bg-black">
                    <img
                      src={thumbnailUrl}
                      alt={trailer.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                    />
                    
                    {/* Hover Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-8 h-8 rounded-full gold-gradient-bg flex items-center justify-center text-black shadow-lg">
                        <Play className="w-4 h-4 fill-black text-black translate-x-0.5" />
                      </div>
                    </div>

                    {/* Tag Badge */}
                    <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded text-[8px] font-bold uppercase bg-black/80 text-[#D4AF37] border border-[#D4AF37]/30 backdrop-blur-md">
                      {trailer.tag}
                    </span>

                    {/* Duration Badge */}
                    <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded text-[8px] font-mono bg-black/80 text-white">
                      {trailer.duration}
                    </span>
                  </div>

                  {/* Title & Category */}
                  <div className="p-2">
                    <h4 className="font-serif text-xs font-bold text-white line-clamp-1 group-hover:text-[#D4AF37] transition-colors">
                      {trailer.title}
                    </h4>
                    <p className="text-[10px] text-gray-400 truncate mt-0.5">
                      {trailer.category}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Custom YouTube URL Loader Bar */}
          <form onSubmit={handleApplyCustomUrl} className="pt-3 border-t border-white/10 flex items-center gap-2">
            <Youtube className="w-4 h-4 text-red-500 shrink-0" />
            <span className="text-[11px] text-gray-300 font-medium shrink-0 hidden sm:inline">
              Play Any Custom YouTube Trailer or Short:
            </span>
            <input
              type="text"
              value={customYoutubeUrl}
              onChange={(e) => setCustomYoutubeUrl(e.target.value)}
              placeholder="Paste YouTube Link or Video ID (e.g. https://www.youtube.com/watch?v=...)"
              className="flex-1 px-3 py-1.5 rounded-xl bg-black/60 border border-white/15 text-white text-xs placeholder:text-gray-600 focus:outline-none focus:border-[#D4AF37]"
            />
            <button
              type="submit"
              className="px-4 py-1.5 rounded-xl bg-white/10 hover:bg-[#D4AF37] hover:text-black border border-[#D4AF37]/30 text-white text-xs font-bold transition-all shrink-0"
            >
              Play Video
            </button>
          </form>

        </div>

      </div>
    </div>
  );
};
