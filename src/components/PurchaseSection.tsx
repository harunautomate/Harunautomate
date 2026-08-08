import React, { useState } from 'react';
import { ShoppingBag, BookOpen, Film, Rocket, Check, Sparkles, CreditCard, ShieldCheck, Mail, ArrowRight } from 'lucide-react';
import { BookItem, TrailerPackage, ServiceItem } from '../types';

interface PurchaseSectionProps {
  onSelectItem: (item: { title: string; price: string; type: string }) => void;
}

export const PurchaseSection: React.FC<PurchaseSectionProps> = ({ onSelectItem }) => {
  const [activeTab, setActiveTab] = useState<'books' | 'trailers' | 'services'>('books');

  const books: BookItem[] = [
    {
      id: 'b1',
      title: 'The Shadow Engine: Hardcover Box Set',
      subtitle: 'Collector Limited Edition (Signed)',
      format: 'Physical Hardcover',
      price: '$49.99',
      originalPrice: '$69.99',
      badge: 'Bestseller',
      description: 'Gold foil embossed spine, high-density parchment paper, full-color concept art inserts, and hand-signed commentary by Harun Automate.',
      coverImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop',
      features: ['Hand-signed by Harun Automate', 'Includes 4K Trailer Code Access', 'Collector Display Slipcase', 'Free Worldwide Express Shipping']
    },
    {
      id: 'b2',
      title: 'The Shadow Engine: Signed Paperback',
      subtitle: 'Author Signature Edition',
      format: 'Trade Paperback',
      price: '$24.99',
      originalPrice: '$29.99',
      badge: 'Popular',
      description: 'Matte dark-charcoal finish, custom typography, includes bookmark and author note.',
      coverImage: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=800&auto=format&fit=crop',
      features: ['Personalized Author Inscription', 'High-texture matte cover', 'Priority Postal Dispatch', 'Digital Companion PDF']
    },
    {
      id: 'b3',
      title: 'The Shadow Engine: Deluxe E-Book',
      subtitle: 'Instant Digital Download (ePub/Kindle)',
      format: 'Digital Multi-Format',
      price: '$9.99',
      originalPrice: '$14.99',
      description: 'Instant download compatible with Kindle, Apple Books, Kobo, and Nook. Includes high-res illustrations.',
      coverImage: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?q=80&w=800&auto=format&fit=crop',
      features: ['DRM-Free ePub & MOBI', 'High-Res Artwork Gallery', 'Instant Delivery to Email', 'Audio Chapter Sampler']
    },
    {
      id: 'b4',
      title: 'The Shadow Engine: Immersive Audiobook',
      subtitle: 'Dolby Atmos Spatial Audio Edition',
      format: 'Audiobook (MP3/Audible)',
      price: '$19.99',
      originalPrice: '$24.99',
      badge: 'Hollywood Audio',
      description: 'Narrated by voice artists with a full cinematic orchestral soundtrack composed by Studio Soundworks.',
      coverImage: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?q=80&w=800&auto=format&fit=crop',
      features: ['Full Cast Audio Narration', 'Orchestral Background Score', 'Unabridged (12 Hours)', 'Includes PDF Director Script']
    }
  ];

  const trailerPackages: TrailerPackage[] = [
    {
      id: 'tp1',
      title: 'Indie Author Starter Trailer',
      tier: 'Essential Package',
      duration: '45-60 Seconds',
      price: '$299',
      badge: 'Great Value',
      description: 'Ideal for independent authors launching on Amazon or social media.',
      deliverables: ['1080p HD Video Resolution', 'Licensed Cinematic Music Score', 'Custom Book 3D Mockup Animation', '2 Revisions Included', 'Turnaround: 5 Days']
    },
    {
      id: 'tp2',
      title: 'Hollywood Cinematic Trailer',
      tier: 'Director Edition',
      duration: '90-120 Seconds',
      price: '$799',
      badge: 'Most Popular',
      description: 'Movie-grade cinematic teaser with voiceover narration, atmospheric sound design, and custom visual effects.',
      deliverables: ['4K Ultra HD Resolution', 'Professional Voiceover Actor', 'Custom VFX & Particle Systems', 'Social Media Formats (16:9 & 9:16)', 'Turnaround: 7 Days']
    },
    {
      id: 'tp3',
      title: '4K Animated Masterpiece',
      tier: 'Studio Executive Edition',
      duration: '2-3 Minutes',
      price: '$1,499',
      badge: 'Full Production',
      description: 'Complete animated story trailer with custom character key art, original score, and full campaign suite.',
      deliverables: ['Custom Character Concept Animation', 'Original Orchestral Score', 'IMDb & TV Broadcast Ready', 'Press Release Video Distribution', 'Turnaround: 14 Days']
    }
  ];

  const services: ServiceItem[] = [
    {
      id: 's1',
      title: 'Book Launch Press Release Blitz',
      price: '$199',
      description: 'Guaranteed distribution across 200+ major media outlets including AP News, Yahoo Finance, and literary blogs.',
      highlights: ['200+ News Outlet Pickups', 'SEO Optimized Press Article', 'PDF Analytics Report', 'Media Contact Blast']
    },
    {
      id: 's2',
      title: 'Social Media Takeover & Campaign',
      price: '$349',
      description: 'Targeted Instagram, TikTok (BookTok), and YouTube Shorts ad campaigns driving pre-orders and sales.',
      highlights: ['Custom Video Shorts & Reels', 'Targeted BookTok Audience Ads', 'Influencer Review Outreach', '14-Day Campaign Management']
    },
    {
      id: 's3',
      title: 'Global Virtual Book Tour',
      price: '$599',
      description: 'Full-scale virtual book tour across top podcasts, author interviews, and literary live streams.',
      highlights: ['5 Podcast Guest Appearances', 'Live Stream Book Q&A Hosting', 'Dedicated Email Newsletter Blast (50K)', 'Author Branding Strategy']
    }
  ];

  const paymentIcons = [
    { name: 'Credit Card', label: 'Credit Card' },
    { name: 'Debit Card', label: 'Debit Card' },
    { name: 'PayPal', label: 'PayPal' },
    { name: 'Stripe', label: 'Stripe' },
    { name: 'Bank Transfer', label: 'Bank Transfer' },
    { name: 'Local Methods', label: 'Local Payment' },
  ];

  return (
    <section id="purchase" className="py-24 bg-[#050507] relative border-t border-b border-white/5">
      {/* Glow Effects */}
      <div className="absolute top-1/2 right-1/4 w-[600px] h-[600px] bg-[#D4AF37]/10 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-[#D4AF37]/30 text-[#D4AF37] text-xs uppercase tracking-widest font-semibold">
            <ShoppingBag className="w-3.5 h-3.5" /> Official Studio Store & Services
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-black text-white">
            BOOKS, TRAILERS & <span className="gold-gradient-text">SERVICES</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-sans">
            Choose your edition or commission StoryFrame Studios to produce a movie-grade trailer for your own literary work.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex justify-center gap-3 mb-12">
          <button
            onClick={() => setActiveTab('books')}
            className={`flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
              activeTab === 'books'
                ? 'gold-gradient-bg text-black shadow-lg shadow-[#D4AF37]/25'
                : 'bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Book Editions
          </button>
          <button
            onClick={() => setActiveTab('trailers')}
            className={`flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
              activeTab === 'trailers'
                ? 'gold-gradient-bg text-black shadow-lg shadow-[#D4AF37]/25'
                : 'bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10'
            }`}
          >
            <Film className="w-4 h-4" />
            Trailer Packages
          </button>
          <button
            onClick={() => setActiveTab('services')}
            className={`flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
              activeTab === 'services'
                ? 'gold-gradient-bg text-black shadow-lg shadow-[#D4AF37]/25'
                : 'bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10'
            }`}
          >
            <Rocket className="w-4 h-4" />
            Book Promotion
          </button>
        </div>

        {/* TAB 1: BOOKS CATALOG */}
        {activeTab === 'books' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 animate-fadeIn">
            {books.map((book) => (
              <div
                key={book.id}
                className="glass-panel p-6 rounded-2xl border border-white/10 hover:border-[#D4AF37]/50 transition-all flex flex-col justify-between group hover:-translate-y-1.5 duration-300 shadow-xl"
              >
                <div>
                  <div className="relative aspect-[4/5] rounded-xl overflow-hidden mb-5 border border-white/10">
                    <img
                      src={book.coverImage}
                      alt={book.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {book.badge && (
                      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest bg-[#D4AF37] text-black">
                        {book.badge}
                      </span>
                    )}
                  </div>

                  <span className="text-[10px] text-[#D4AF37] font-semibold uppercase tracking-widest">
                    {book.format}
                  </span>
                  <h3 className="font-serif-luxury font-bold text-lg text-white group-hover:text-[#D4AF37] transition-colors mt-1">
                    {book.title}
                  </h3>
                  <p className="text-[11px] text-gray-400 mb-3">{book.subtitle}</p>

                  <p className="text-xs text-gray-300 leading-relaxed mb-4 font-sans line-clamp-3">
                    {book.description}
                  </p>

                  <ul className="space-y-1.5 mb-6 text-[11px] text-gray-400">
                    {book.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <span className="font-serif font-black text-xl gold-gradient-text">{book.price}</span>
                    {book.originalPrice && (
                      <span className="text-xs text-gray-500 line-through ml-2">{book.originalPrice}</span>
                    )}
                  </div>

                  <button
                    onClick={() => onSelectItem({ title: book.title, price: book.price, type: 'Book Edition' })}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-full gold-gradient-bg text-black font-bold text-xs uppercase tracking-wider hover:opacity-95 shadow-md"
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 2: TRAILER PACKAGES */}
        {activeTab === 'trailers' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 animate-fadeIn">
            {trailerPackages.map((pkg) => (
              <div
                key={pkg.id}
                className={`p-8 rounded-3xl border transition-all relative flex flex-col justify-between ${
                  pkg.badge === 'Most Popular'
                    ? 'glass-panel-gold border-[#D4AF37] shadow-2xl scale-105 z-10'
                    : 'glass-panel border-white/10 hover:border-[#D4AF37]/40'
                }`}
              >
                <div>
                  {pkg.badge && (
                    <span className="inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-[#D4AF37] text-black mb-4">
                      {pkg.badge}
                    </span>
                  )}

                  <h3 className="font-serif-luxury font-bold text-2xl text-white mb-1">
                    {pkg.title}
                  </h3>
                  <p className="text-xs text-[#D4AF37] font-semibold uppercase tracking-widest mb-4">
                    {pkg.tier} • {pkg.duration}
                  </p>

                  <div className="my-6">
                    <span className="font-serif font-black text-4xl gold-gradient-text">{pkg.price}</span>
                    <span className="text-xs text-gray-400 ml-2">USD / Complete Production</span>
                  </div>

                  <p className="text-xs text-gray-300 leading-relaxed mb-6 font-sans">
                    {pkg.description}
                  </p>

                  <div className="space-y-2 mb-8">
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Deliverables Included:</p>
                    {pkg.deliverables.map((d, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-gray-300">
                        <Check className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => onSelectItem({ title: pkg.title, price: pkg.price, type: 'Book Trailer Package' })}
                  className="w-full py-3.5 rounded-full gold-gradient-bg text-black font-bold text-xs uppercase tracking-widest hover:opacity-95 shadow-xl transition-all"
                >
                  Commission Trailer Package
                </button>
              </div>
            ))}
          </div>
        )}

        {/* TAB 3: PROMOTION SERVICES */}
        {activeTab === 'services' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 animate-fadeIn">
            {services.map((srv) => (
              <div
                key={srv.id}
                className="glass-panel p-8 rounded-3xl border border-white/10 hover:border-[#D4AF37]/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-serif-luxury font-bold text-xl text-white mb-2">
                    {srv.title}
                  </h3>
                  <div className="my-4">
                    <span className="font-serif font-black text-3xl gold-gradient-text">{srv.price}</span>
                  </div>

                  <p className="text-xs text-gray-300 leading-relaxed mb-6 font-sans">
                    {srv.description}
                  </p>

                  <div className="space-y-2 mb-8">
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Highlights:</p>
                    {srv.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-gray-300">
                        <Check className="w-4 h-4 text-[#D4AF37] shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => onSelectItem({ title: srv.title, price: srv.price, type: 'Book Promotion Service' })}
                  className="w-full py-3.5 rounded-full bg-white/10 hover:bg-[#D4AF37] hover:text-black border border-[#D4AF37]/40 text-white font-bold text-xs uppercase tracking-widest transition-all"
                >
                  Order Service
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Supported Payment Methods Guarantee Banner */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 max-w-4xl mx-auto text-center space-y-4">
          <div className="flex items-center justify-center gap-2 text-[#D4AF37] text-xs font-bold uppercase tracking-widest">
            <ShieldCheck className="w-5 h-5 text-[#D4AF37]" /> Accepted Payment Options & Instant Email Dispatch
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-3">
            {paymentIcons.map((pm, i) => (
              <span key={i} className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300 font-medium">
                {pm.label}
              </span>
            ))}
          </div>

          <p className="text-xs text-gray-400 max-w-2xl mx-auto font-sans">
            Every payment button initiates contact through <a href="mailto:harunautomate@gmail.com" className="text-[#D4AF37] underline font-semibold">harunautomate@gmail.com</a>. Once submitted, Harun Automate will personally verify your specifications and send secure payment links or invoice details.
          </p>
        </div>

      </div>
    </section>
  );
};
