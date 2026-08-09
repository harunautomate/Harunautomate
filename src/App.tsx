import React, { useState, useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutBook } from './components/AboutBook';
import { AuthorSection } from './components/AuthorSection';
import { Testimonials } from './components/Testimonials';
import { Gallery } from './components/Gallery';
import { PurchaseSection } from './components/PurchaseSection';
import { Newsletter } from './components/Newsletter';
import { FAQ } from './components/FAQ';
import { ContactSection } from './components/ContactSection';
import { FloatingFeatures } from './components/FloatingFeatures';
import { Footer } from './components/Footer';
import { TrailersPage } from './components/TrailersPage';
import { TrailerModal } from './components/TrailerModal';
import { OrderModal } from './components/OrderModal';
import { SampleReaderModal } from './components/SampleReaderModal';
import { PolicyModal } from './components/PolicyModal';
import { AiStudioSuite } from './components/AiStudioSuite';
import { PaystackSubscriptionModal, SubscriptionState } from './components/PaystackSubscriptionModal';
import { Sparkles, Film, BookOpen, UserCheck, ShoppingBag, MessageSquare, Play, ArrowRight, ShieldCheck, Star } from 'lucide-react';

export const App: React.FC = () => {
  const validPages = ['home', 'about-book', 'meet-author', 'trailers', 'ai-studio', 'gallery', 'store', 'faq'];

  const getPageFromUrl = () => {
    const page = window.location.pathname.replace('/', '');
    return validPages.includes(page) ? page : 'home';
  };

  const [activePage, setActivePage] = useState<string>(getPageFromUrl());
  const [isTrailerModalOpen, setIsTrailerModalOpen] = useState(false);
  const [isSampleOpen, setIsSampleOpen] = useState(false);
  const [orderProduct, setOrderProduct] = useState<{ title: string; price: string; type: string } | null>(null);
  const [policyType, setPolicyType] = useState<'privacy' | 'terms' | null>(null);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);

  // Paystack Subscription & Free Trial Quota State
  const [isPaystackModalOpen, setIsPaystackModalOpen] = useState(false);
  const [subscription, setSubscription] = useState<SubscriptionState>(() => {
    try {
      const saved = localStorage.getItem('storyframe_subscription');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.expiresAt && new Date(parsed.expiresAt) < new Date()) {
          return { active: false, plan: 'Free', freeUsesRemaining: 0 };
        }
        return parsed;
      }
    } catch (e) {
      console.log('Error reading subscription state');
    }
    return { active: false, plan: 'Free', freeUsesRemaining: 3 };
  });

  const handleUpdateSubscription = (newSub: SubscriptionState) => {
    setSubscription(newSub);
    try {
      localStorage.setItem('storyframe_subscription', JSON.stringify(newSub));
    } catch (e) {
      console.log('Error persisting subscription');
    }
  };

  const handleUseQuota = (): boolean => {
    if (subscription.active) return true;
    if (subscription.freeUsesRemaining > 0) {
      const updated: SubscriptionState = {
        ...subscription,
        freeUsesRemaining: subscription.freeUsesRemaining - 1
      };
      handleUpdateSubscription(updated);
      return true;
    } else {
      setIsPaystackModalOpen(true);
      return false;
    }
  };

  // Audio Ref for ambient soundtrack
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio();
    audio.src = 'https://assets.mixkit.co/music/preview/mixkit-cinematic-atmosphere-102.mp3';
    audio.loop = true;
    audio.volume = 0.2;
    audioRef.current = audio;

    return () => {
      audio.pause();
    };
  }, []);

  // Dynamic SEO metadata update based on activePage
  useEffect(() => {
    const seoMap: Record<string, { title: string; description: string }> = {
      home: {
        title: "StoryFrame Studios — The Shadow Engine | Official Cinematic Book & Trailers",
        description: "Official website for The Shadow Engine by Harun Automate. Experience 4K viral video trailers, 3D interactive book previews, e-books, and collector box sets."
      },
      'about-book': {
        title: "About The Shadow Engine — StoryFrame Studios",
        description: "Discover the thrilling world of District 9, quantum intelligence, and the fight for human autonomy in Harun Automate's bestselling sci-fi novel."
      },
      'meet-author': {
        title: "Harun Automate — Author Profile | StoryFrame Studios",
        description: "Meet Harun Automate, visionary sci-fi writer, AI systems architect, and story director of The Shadow Engine."
      },
      trailers: {
        title: "4K Viral Trailers Hub — StoryFrame Cinema | StoryFrame Studios",
        description: "Watch high-octane 4K book trailers, blockbuster sci-fi teasers, and custom concept videos curated by StoryFrame Studios."
      },
      'ai-studio': {
        title: "AI Creative Studio — StoryFrame Studios | 4K Video, Music & Speech Suite",
        description: "Generate 4K Veo videos, Lyria music soundtracks, verbatim audio transcriptions, and deep reasoning scripts with StoryFrame AI Studio."
      },
      gallery: {
        title: "Cinematic Visual Gallery — StoryFrame Studios",
        description: "Explore 4K concept art, character designs, and futuristic environment artwork from The Shadow Engine universe."
      },
      store: {
        title: "Store & Collector Packages — The Shadow Engine | StoryFrame Studios",
        description: "Purchase hardcovers, digital e-books, audiobooks, and signed collector box sets with worldwide shipping."
      },
      faq: {
        title: "FAQ & Contact Support — StoryFrame Studios",
        description: "Get answers to frequently asked questions about shipping, digital downloads, custom trailer production, and contact our studio team."
      }
    };

    const currentSeo = seoMap[activePage] || seoMap.home;
    document.title = currentSeo.title;

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', currentSeo.description);
  }, [activePage]);

  const toggleAudio = () => {
    if (!audioRef.current) return;
    if (isAudioPlaying) {
      audioRef.current.pause();
      setIsAudioPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsAudioPlaying(true);
      }).catch((e) => {
        console.log('Audio playback initiated:', e);
        setIsAudioPlaying(true);
      });
    }
  };

   const handleSelectPage = (pageId: string) => {
    setActivePage(pageId);

    const newUrl = pageId === 'home' ? '/' : `/${pageId}`;
    window.history.pushState({}, '', newUrl);

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenStoreWithProduct = (product: { title: string; price: string; type: string }) => {
    setOrderProduct(product);
  };

  const handleDefaultOpenStore = () => {
    if (activePage !== 'store') {
      handleSelectPage('store');
    }
    setOrderProduct({
      title: 'The Shadow Engine: Hardcover Collector Edition',
      price: '$49.99',
      type: 'Hardcover Collector Box Set'
    });
  };

  return (
    <div className="min-h-screen bg-[#050507] text-gray-100 flex flex-col font-sans selection:bg-[#D4AF37] selection:text-black">
      
      {/* Header Page Navigation Bar */}
      <Header
        activePage={activePage}
        onSelectPage={handleSelectPage}
        onOpenStore={() => handleSelectPage('store')}
        isAudioPlaying={isAudioPlaying}
        toggleAudio={toggleAudio}
      />

      {/* Main Page View Switcher */}
      <main className="flex-1">
        
        {/* PAGE 1: HOME PAGE */}
        {activePage === 'home' && (
          <div className="animate-fadeIn space-y-16">
            <Hero
              onOpenTrailer={() => handleSelectPage('trailers')}
              onOpenStore={() => handleSelectPage('store')}
              onOpenSample={() => setIsSampleOpen(true)}
            />

            {/* Quick Explore Pages Hub Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-t border-white/10">
              <div className="text-center max-w-2xl mx-auto mb-10">
                <span className="text-[#D4AF37] text-xs font-semibold uppercase tracking-widest flex items-center justify-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> StoryFrame Ecosystem
                </span>
                <h2 className="font-serif-luxury text-2xl sm:text-4xl font-bold text-white mt-2">
                  EXPLORE DEDICATED <span className="gold-gradient-text">PAGES</span>
                </h2>
                <p className="text-gray-400 text-xs sm:text-sm mt-2">
                  Navigate seamlessly through distinct pages to discover the novel, author, 4K viral trailers, AI studio suite, and store packages.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                
                {/* Page Card: About Book */}
                <div
                  onClick={() => handleSelectPage('about-book')}
                  className="group relative p-6 rounded-2xl bg-[#0c0c12] border border-white/10 hover:border-[#D4AF37] cursor-pointer transition-all hover:-translate-y-1 shadow-xl"
                >
                  <div className="w-12 h-12 rounded-xl gold-gradient-bg flex items-center justify-center text-black mb-4">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-white group-hover:text-[#D4AF37] transition-colors flex items-center justify-between">
                    <span>About The Book</span>
                    <ArrowRight className="w-4 h-4 text-[#D4AF37] group-hover:translate-x-1 transition-transform" />
                  </h3>
                  <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                    Dive into District 9, quantum core rebellion, and the fight for human autonomy against rogue artificial intelligence.
                  </p>
                </div>

                {/* Page Card: 4K Trailers */}
                <div
                  onClick={() => handleSelectPage('trailers')}
                  className="group relative p-6 rounded-2xl bg-[#0c0c12] border border-[#D4AF37]/40 hover:border-[#D4AF37] cursor-pointer transition-all hover:-translate-y-1 shadow-xl ring-1 ring-[#D4AF37]/20"
                >
                  <span className="absolute top-3 right-3 px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-[#D4AF37] text-black">
                    FEATURED
                  </span>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#050507] p-[1px] mb-4">
                    <div className="w-full h-full bg-[#0a0a0d] rounded-xl flex items-center justify-center">
                      <Play className="w-6 h-6 text-[#D4AF37] fill-[#D4AF37]" />
                    </div>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-white group-hover:text-[#D4AF37] transition-colors flex items-center justify-between">
                    <span>4K Trailers Hub</span>
                    <ArrowRight className="w-4 h-4 text-[#D4AF37] group-hover:translate-x-1 transition-transform" />
                  </h3>
                  <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                    Watch cinematic trailers, blockbuster sci-fi teasers, and custom video concepts in embedded 4K YouTube resolution.
                  </p>
                </div>

                {/* Page Card: AI Studio */}
                <div
                  onClick={() => handleSelectPage('ai-studio')}
                  className="group relative p-6 rounded-2xl bg-[#0c0c12] border border-[#D4AF37]/40 hover:border-[#D4AF37] cursor-pointer transition-all hover:-translate-y-1 shadow-xl"
                >
                  <span className="absolute top-3 right-3 px-2 py-0.5 rounded text-[9px] font-extrabold uppercase bg-emerald-500 text-black">
                    AI PRO
                  </span>
                  <div className="w-12 h-12 rounded-xl gold-gradient-bg flex items-center justify-center text-black mb-4">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-white group-hover:text-[#D4AF37] transition-colors flex items-center justify-between">
                    <span>AI Studio Suite</span>
                    <ArrowRight className="w-4 h-4 text-[#D4AF37] group-hover:translate-x-1 transition-transform" />
                  </h3>
                  <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                    Generate 4K Veo video, Lyria music, audio transcriptions, and high-level reasoning scripts with 3 free trial generations.
                  </p>
                </div>

                {/* Page Card: Store */}
                <div
                  onClick={() => handleSelectPage('store')}
                  className="group relative p-6 rounded-2xl bg-[#0c0c12] border border-white/10 hover:border-[#D4AF37] cursor-pointer transition-all hover:-translate-y-1 shadow-xl"
                >
                  <div className="w-12 h-12 rounded-xl gold-gradient-bg flex items-center justify-center text-black mb-4">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-white group-hover:text-[#D4AF37] transition-colors flex items-center justify-between">
                    <span>Store & Offers</span>
                    <ArrowRight className="w-4 h-4 text-[#D4AF37] group-hover:translate-x-1 transition-transform" />
                  </h3>
                  <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                    Pre-order signed hardcover editions, digital e-books, audiobooks, and collector box sets with worldwide shipping.
                  </p>
                </div>

              </div>
            </section>

            {/* Testimonials Banner */}
            <Testimonials />

            {/* Newsletter */}
            <Newsletter />
          </div>
        )}

        {/* PAGE 2: ABOUT BOOK PAGE */}
        {activePage === 'about-book' && (
          <div className="animate-fadeIn pt-20">
            <AboutBook
              onOpenSample={() => setIsSampleOpen(true)}
              onOpenStore={handleDefaultOpenStore}
            />
          </div>
        )}

        {/* PAGE 3: MEET AUTHOR PAGE */}
        {activePage === 'meet-author' && (
          <div className="animate-fadeIn pt-20">
            <AuthorSection />
          </div>
        )}

        {/* PAGE 4: DEDICATED 4K TRAILERS HUB PAGE */}
        {activePage === 'trailers' && (
          <TrailersPage
            onBackToHome={() => handleSelectPage('home')}
            onOpenStore={handleDefaultOpenStore}
          />
        )}

        {/* PAGE 5: AI CREATIVE STUDIO SUITE PAGE */}
        {activePage === 'ai-studio' && (
          <div className="animate-fadeIn pt-20">
            <AiStudioSuite
              subscription={subscription}
              onOpenPaystackModal={() => setIsPaystackModalOpen(true)}
              onUseQuota={handleUseQuota}
            />
          </div>
        )}

        {/* PAGE 6: CINEMATIC GALLERY PAGE */}
        {activePage === 'gallery' && (
          <div className="animate-fadeIn pt-20">
            <Gallery />
          </div>
        )}

        {/* PAGE 7: STORE & PACKAGES PAGE */}
        {activePage === 'store' && (
          <div className="animate-fadeIn pt-20">
            <PurchaseSection onSelectItem={handleOpenStoreWithProduct} />
          </div>
        )}

        {/* PAGE 8: FAQ & CONTACT PAGE */}
        {activePage === 'faq' && (
          <div className="animate-fadeIn pt-20 space-y-12">
            <FAQ />
            <ContactSection />
          </div>
        )}

      </main>

      {/* Footer */}
      <Footer
        onOpenPrivacy={() => setPolicyType('privacy')}
        onOpenTerms={() => setPolicyType('terms')}
      />

      {/* Floating Action Triggers (WhatsApp + AI Chatbot) */}
      <FloatingFeatures />

      {/* Paystack Subscription & Receipt Confirmation Modal */}
      <PaystackSubscriptionModal
        isOpen={isPaystackModalOpen}
        onClose={() => setIsPaystackModalOpen(false)}
        subscription={subscription}
        onUpdateSubscription={handleUpdateSubscription}
      />

      {/* Video Trailer Modal (Backwards compatible fallback) */}
      <TrailerModal
        isOpen={isTrailerModalOpen}
        onClose={() => setIsTrailerModalOpen(false)}
        onOpenStore={handleDefaultOpenStore}
        onOpenFullTrailersPage={() => handleSelectPage('trailers')}
      />

      {/* Sample Reader Modal */}
      <SampleReaderModal
        isOpen={isSampleOpen}
        onClose={() => setIsSampleOpen(false)}
        onOpenStore={handleDefaultOpenStore}
      />

      {/* Checkout Order Inquiry Modal */}
      <OrderModal
        isOpen={!!orderProduct}
        onClose={() => setOrderProduct(null)}
        selectedProduct={orderProduct}
      />

      {/* Policy Terms Modal */}
      <PolicyModal
        isOpen={!!policyType}
        type={policyType}
        onClose={() => setPolicyType(null)}
      />

    </div>
  );
};

export default App;

