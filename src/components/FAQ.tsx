import React, { useState } from 'react';
import { HelpCircle, ChevronDown, Sparkles, MessageSquare } from 'lucide-react';
import { FAQItem } from '../types';

export const FAQ: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('f1');

  const faqs: FAQItem[] = [
    {
      id: 'f1',
      question: 'How do I purchase physical signed editions or custom book trailer packages?',
      answer: 'Every order button on StoryFrame Studios initiates direct contact with harunautomate@gmail.com. When you select a book edition or trailer package, an inquiry form opens allowing you to select your payment option (Credit Card, PayPal, Stripe, Bank Transfer, Local Payments) and specify any dedication. We respond within 12 hours with payment processing and shipping confirmations.',
      category: 'General'
    },
    {
      id: 'f2',
      question: 'What is the production turnaround for a Book Trailer Package?',
      answer: 'Indie Author Starter Trailers take 5 business days, Hollywood Cinematic Trailers take 7 business days, and 4K Animated Masterpieces take 14 business days. You receive full review drafts with up to 2 included revision rounds.',
      category: 'Trailers'
    },
    {
      id: 'f3',
      question: 'Do I own full commercial rights to my commissioned book trailer?',
      answer: 'Yes! Upon final delivery, StoryFrame Studios grants you 100% royalty-free, perpetual commercial rights to broadcast, advertise, stream, and embed your book trailer across TV, YouTube, social media, and retail sites.',
      category: 'Trailers'
    },
    {
      id: 'f4',
      question: 'How does international shipping work for Hardcover Box Sets?',
      answer: 'We ship signed physical books globally with tracked express courier (DHL / FedEx). Hardcovers arrive wrapped in protective display slipcases and bubble packaging to ensure flawless collector condition.',
      category: 'Shipping'
    },
    {
      id: 'f5',
      question: 'Can I request a custom package tailored to my book budget?',
      answer: 'Absolutely. Contact Harun Automate directly via harunautomate@gmail.com or WhatsApp +2348101628877 to outline your budget and goals. We create bespoke packages combining trailers, press releases, and social media blitzes.',
      category: 'Services'
    }
  ];

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 bg-[#050507] relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-[#D4AF37]/30 text-[#D4AF37] text-xs uppercase tracking-widest font-semibold">
            <HelpCircle className="w-3.5 h-3.5" /> Frequently Asked Questions
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-black text-white">
            NEED <span className="gold-gradient-text">CLARIFICATION?</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-sans">
            Find answers regarding book orders, trailer production timelines, copyright licensing, and payment methods.
          </p>
        </div>

        {/* Animated Accordion Stack */}
        <div className="space-y-4">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'glass-panel-gold border-[#D4AF37]/60 shadow-xl'
                    : 'glass-panel border-white/10 hover:border-white/20'
                }`}
              >
                <button
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="font-serif-luxury font-bold text-base sm:text-lg text-white">
                    {faq.question}
                  </span>
                  <div className={`p-2 rounded-full transition-transform duration-300 ${isOpen ? 'bg-[#D4AF37] text-black rotate-180' : 'bg-white/5 text-gray-400'}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 border-t border-white/10 pt-4 animate-fadeIn">
                    <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Extra Support Prompt */}
        <div className="mt-12 text-center">
          <p className="text-xs text-gray-400">
            Have a custom question not listed here? Direct email:{' '}
            <a href="mailto:harunautomate@gmail.com" className="text-[#D4AF37] font-semibold underline">
              harunautomate@gmail.com
            </a>{' '}
            or WhatsApp{' '}
            <a href="https://wa.me/2348101628877" className="text-[#D4AF37] font-semibold underline">
              +2348101628877
            </a>
          </p>
        </div>

      </div>
    </section>
  );
};
