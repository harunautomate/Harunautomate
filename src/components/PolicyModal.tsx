import React from 'react';
import { X, ShieldCheck, FileText } from 'lucide-react';

interface PolicyModalProps {
  isOpen: boolean;
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export const PolicyModal: React.FC<PolicyModalProps> = ({ isOpen, type, onClose }) => {
  if (!isOpen || !type) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-fadeIn">
      <div className="relative max-w-2xl w-full bg-[#0c0c12] border border-[#D4AF37]/30 rounded-2xl overflow-hidden shadow-2xl max-h-[85vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 bg-[#121218] border-b border-white/10">
          <div className="flex items-center gap-2.5">
            {type === 'privacy' ? <ShieldCheck className="w-5 h-5 text-[#D4AF37]" /> : <FileText className="w-5 h-5 text-[#D4AF37]" />}
            <h3 className="font-serif-luxury font-bold text-base text-white uppercase tracking-wider">
              {type === 'privacy' ? 'PRIVACY POLICY' : 'TERMS & CONDITIONS'} — STORYFRAME STUDIOS
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-4 text-xs text-gray-300 leading-relaxed font-sans">
          {type === 'privacy' ? (
            <>
              <p className="font-semibold text-white">1. Commitment to Privacy</p>
              <p>StoryFrame Studios (founded by Harun Automate) values your privacy. Form submissions and email transactions are securely handled directly via harunautomate@gmail.com and FormSubmit encryption protocols.</p>
              
              <p className="font-semibold text-white">2. Data Usage & Protection</p>
              <p>We do not sell, rent, or trade subscriber or buyer personal information to third parties. Emails collected for newsletter subscriptions are used strictly to deliver book updates, prologue downloads, and trailer previews.</p>

              <p className="font-semibold text-white">3. Payment & Transaction Security</p>
              <p>All payment transactions (Credit Card, Debit Card, PayPal, Stripe, Bank Transfer, Local Payments) are processed via secure email verification and verified gateway links sent directly by Harun Automate.</p>

              <p className="font-semibold text-white">4. Contact Information</p>
              <p>For privacy queries, contact harunautomate@gmail.com or WhatsApp +2348101628877.</p>
            </>
          ) : (
            <>
              <p className="font-semibold text-white">1. Terms of Service Overview</p>
              <p>By accessing StoryFrame Studios (StoryFrameAutomate), you agree to comply with our commercial terms regarding digital products, physical book shipments, and book trailer production services.</p>

              <p className="font-semibold text-white">2. Intellectual Property & Copyright</p>
              <p>All literature, 3D book renders, artwork, trailer video assets, and orchestral compositions contained on this platform are copyrighted by StoryFrame Studios and Harun Automate.</p>

              <p className="font-semibold text-white">3. Custom Trailer Commission Terms</p>
              <p>Upon final payment and delivery of commissioned Book Trailer Packages, the author holds full perpetual, royalty-free commercial rights to distribute their trailer on all broadcast and social media channels.</p>

              <p className="font-semibold text-white">4. Inquiries & Order Fulfillment</p>
              <p>Every purchase request is routed directly to harunautomate@gmail.com. Order fulfillment for physical books begins within 24 hours of payment verification.</p>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#121218] border-t border-white/10 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-full gold-gradient-bg text-black font-bold text-xs uppercase tracking-wider"
          >
            I Understand & Agree
          </button>
        </div>

      </div>
    </div>
  );
};
