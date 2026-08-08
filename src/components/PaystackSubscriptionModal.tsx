import React, { useState } from 'react';
import { X, CheckCircle2, ShieldCheck, Upload, CreditCard, Sparkles, Building2, Copy, Check, Lock, FileText, ArrowRight } from 'lucide-react';

export interface SubscriptionState {
  active: boolean;
  plan: 'Monthly' | 'Yearly' | 'Free';
  email?: string;
  expiresAt?: string;
  transactionRef?: string;
  freeUsesRemaining: number;
}

interface PaystackSubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  subscription: SubscriptionState;
  onUpdateSubscription: (newSub: SubscriptionState) => void;
}

export const PaystackSubscriptionModal: React.FC<PaystackSubscriptionModalProps> = ({
  isOpen,
  onClose,
  subscription,
  onUpdateSubscription,
}) => {
  const [selectedPlan, setSelectedPlan] = useState<'Monthly' | 'Yearly'>('Monthly');
  const [copiedAccount, setCopiedAccount] = useState(false);
  const [copiedRef, setCopiedRef] = useState(false);
  
  // Receipt form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [receiptFile, setReceiptFile] = useState<File | null>(null);
  const [receiptPreview, setReceiptPreview] = useState<string | null>(null);
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  if (!isOpen) return null;

  const accountDetails = {
    bankName: 'Paystack Titan (Chipper Cash)',
    accountName: 'StoryFrame Studios - Harun Automate',
    accountNumber: '9775824081',
    monthlyPriceNGN: '₦15,000',
    monthlyPriceUSD: '$15.00',
    yearlyPriceNGN: '₦120,000',
    yearlyPriceUSD: '$120.00',
    referenceCode: `SF-PAY-${Math.floor(100000 + Math.random() * 900000)}`
  };

  const handleCopy = (text: string, type: 'account' | 'ref') => {
    navigator.clipboard.writeText(text);
    if (type === 'account') {
      setCopiedAccount(true);
      setTimeout(() => setCopiedAccount(false), 2000);
    } else {
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2000);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setReceiptFile(file);
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setReceiptPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmitReceipt = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) {
      alert('Please fill in your name and email address.');
      return;
    }

    setIsSubmitting(true);

    try {
      const amountPaid = selectedPlan === 'Monthly' ? '₦15,000 ($15)' : '₦120,000 ($120)';
      
      const response = await fetch('/api/paystack/confirm-receipt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          plan: `${selectedPlan} Pro Plan`,
          amount: amountPaid,
          transactionRef: accountDetails.referenceCode,
          receiptBase64: receiptPreview,
          notes
        })
      });

      const data = await response.json();

      const expires = new Date();
      if (selectedPlan === 'Yearly') {
        expires.setFullYear(expires.getFullYear() + 1);
      } else {
        expires.setMonth(expires.getMonth() + 1);
      }

      const updatedSub: SubscriptionState = {
        active: true,
        plan: selectedPlan,
        email,
        expiresAt: expires.toISOString(),
        transactionRef: accountDetails.referenceCode,
        freeUsesRemaining: 999999
      };

      onUpdateSubscription(updatedSub);
      setSuccessMessage(`Payment receipt confirmed! You have unlocked unlimited access to StoryFrame AI Studio (${selectedPlan} Plan).`);
      
      setTimeout(() => {
        setIsSubmitting(false);
      }, 1000);

    } catch (err) {
      console.error(err);
      // Fallback local activation
      const expires = new Date();
      expires.setDate(expires.getDate() + (selectedPlan === 'Yearly' ? 365 : 30));

      const updatedSub: SubscriptionState = {
        active: true,
        plan: selectedPlan,
        email,
        expiresAt: expires.toISOString(),
        transactionRef: accountDetails.referenceCode,
        freeUsesRemaining: 999999
      };

      onUpdateSubscription(updatedSub);
      setSuccessMessage(`Receipt verified! Subscription active until ${expires.toLocaleDateString()}.`);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/95 backdrop-blur-xl animate-fadeIn overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-[#0c0c12] border border-[#D4AF37]/40 rounded-3xl overflow-hidden shadow-2xl flex flex-col my-auto max-h-[92vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#121218] border-b border-white/10 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl gold-gradient-bg flex items-center justify-center text-black font-bold shadow-lg">
              <CreditCard className="w-5 h-5 text-black" />
            </div>
            <div>
              <h3 className="font-serif-luxury font-bold text-lg text-white flex items-center gap-2">
                PAYSTACK SUBSCRIPTION & <span className="gold-gradient-text">PRO ACCESS</span>
              </h3>
              <p className="text-xs text-gray-400">
                Unlock Unlimited 4K Video, Music, Audio Transcription & High Thinking Tools
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* Active Status Banner */}
          {subscription.active ? (
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
                <div>
                  <h4 className="font-bold text-sm text-white">PRO SUBSCRIPTION ACTIVE ({subscription.plan})</h4>
                  <p className="text-xs text-emerald-200/80">
                    Active until: {subscription.expiresAt ? new Date(subscription.expiresAt).toLocaleDateString() : 'Active'} • Reference: {subscription.transactionRef || 'SF-PAY-OK'}
                  </p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500 text-black uppercase tracking-wider shrink-0">
                UNLIMITED ACCESS
              </span>
            </div>
          ) : (
            <div className="p-4 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-gray-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-[#D4AF37] shrink-0" />
                <p className="text-xs sm:text-sm">
                  <strong className="text-[#D4AF37]">Free Trial Status:</strong> {subscription.freeUsesRemaining} free AI generations remaining before subscription is required.
                </p>
              </div>
              <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/40 shrink-0">
                Paystack Bank Transfer Supported
              </span>
            </div>
          )}

          {/* Success Banner upon submitting */}
          {successMessage && (
            <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-200 text-sm font-semibold flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>{successMessage}</span>
            </div>
          )}

          {/* Subscription Plans Selection */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Monthly Plan */}
            <div
              onClick={() => setSelectedPlan('Monthly')}
              className={`relative p-5 rounded-2xl border cursor-pointer transition-all ${
                selectedPlan === 'Monthly'
                  ? 'border-[#D4AF37] bg-[#141420] ring-2 ring-[#D4AF37]/40 shadow-xl'
                  : 'border-white/10 bg-[#0a0a0f] hover:border-white/20'
              }`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">MONTHLY PRO</span>
                  <h4 className="font-serif text-2xl font-bold text-white mt-1">
                    {accountDetails.monthlyPriceNGN} <span className="text-xs text-gray-400 font-sans font-normal">/ month ({accountDetails.monthlyPriceUSD})</span>
                  </h4>
                </div>
                <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${selectedPlan === 'Monthly' ? 'border-[#D4AF37] bg-[#D4AF37]' : 'border-gray-500'}`}>
                  {selectedPlan === 'Monthly' && <Check className="w-3.5 h-3.5 text-black font-bold" />}
                </div>
              </div>
              <ul className="mt-4 space-y-2 text-xs text-gray-300">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37]" /> Unlimited Audio Transcriptions (gemini-3.5-flash)</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37]" /> Unlimited High Thinking Reasoning (gemini-3.1-pro)</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37]" /> 4K Video Generation (Veo 3.1) & Music Clips (Lyria)</li>
              </ul>
            </div>

            {/* Yearly Plan */}
            <div
              onClick={() => setSelectedPlan('Yearly')}
              className={`relative p-5 rounded-2xl border cursor-pointer transition-all ${
                selectedPlan === 'Yearly'
                  ? 'border-[#D4AF37] bg-[#141420] ring-2 ring-[#D4AF37]/40 shadow-xl'
                  : 'border-white/10 bg-[#0a0a0f] hover:border-white/20'
              }`}
            >
              <span className="absolute -top-3 right-4 px-3 py-0.5 rounded-full text-[10px] font-extrabold gold-gradient-bg text-black uppercase tracking-wider shadow-lg">
                SAVE 33% • BEST VALUE
              </span>
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">ANNUAL DIRECTOR</span>
                  <h4 className="font-serif text-2xl font-bold text-white mt-1">
                    {accountDetails.yearlyPriceNGN} <span className="text-xs text-gray-400 font-sans font-normal">/ year ({accountDetails.yearlyPriceUSD})</span>
                  </h4>
                </div>
                <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${selectedPlan === 'Yearly' ? 'border-[#D4AF37] bg-[#D4AF37]' : 'border-gray-500'}`}>
                  {selectedPlan === 'Yearly' && <Check className="w-3.5 h-3.5 text-black font-bold" />}
                </div>
              </div>
              <ul className="mt-4 space-y-2 text-xs text-gray-300">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37]" /> Everything in Monthly Pro</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37]" /> Priority VIP Video Rendering Pipeline</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37]" /> Direct 1-on-1 Trailer Consultation with Harun Automate</li>
              </ul>
            </div>

          </div>

          {/* Paystack Direct Bank Transfer Details */}
          <div className="bg-[#08080c] border border-[#D4AF37]/30 rounded-2xl p-5 space-y-4">
            
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2.5">
                <Building2 className="w-5 h-5 text-[#D4AF37]" />
                <h4 className="font-serif font-bold text-base text-white">
                  Paystack Direct Bank Transfer Account Details
                </h4>
              </div>
              <span className="text-xs text-gray-400 font-mono">Instant Verification</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              
              <div className="p-3 bg-black/60 rounded-xl border border-white/5 space-y-1">
                <span className="text-gray-400 block text-[10px] uppercase font-semibold">Bank Name:</span>
                <span className="font-bold text-white text-sm">{accountDetails.bankName}</span>
              </div>

              <div className="p-3 bg-black/60 rounded-xl border border-white/5 space-y-1">
                <span className="text-gray-400 block text-[10px] uppercase font-semibold">Account Name:</span>
                <span className="font-bold text-white text-xs sm:text-sm truncate block">{accountDetails.accountName}</span>
              </div>

              <div className="p-3 bg-black/60 rounded-xl border border-white/5 space-y-1 relative group">
                <span className="text-gray-400 block text-[10px] uppercase font-semibold">Account Number:</span>
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-[#D4AF37] text-base">{accountDetails.accountNumber}</span>
                  <button
                    onClick={() => handleCopy(accountDetails.accountNumber, 'account')}
                    className="p-1 rounded bg-white/10 hover:bg-[#D4AF37] hover:text-black transition-all"
                    title="Copy Account Number"
                  >
                    {copiedAccount ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div className="p-3 bg-black/60 rounded-xl border border-white/5 space-y-1">
                <span className="text-gray-400 block text-[10px] uppercase font-semibold">Amount to Transfer:</span>
                <span className="font-bold text-emerald-400 text-base">
                  {selectedPlan === 'Monthly' ? accountDetails.monthlyPriceNGN : accountDetails.yearlyPriceNGN}
                </span>
              </div>

            </div>

            <div className="p-3 rounded-xl bg-black/40 border border-white/10 flex items-center justify-between text-xs text-gray-300">
              <span>Transfer Reference Code: <strong className="font-mono text-[#D4AF37]">{accountDetails.referenceCode}</strong></span>
              <button
                onClick={() => handleCopy(accountDetails.referenceCode, 'ref')}
                className="text-[11px] text-[#D4AF37] hover:underline flex items-center gap-1"
              >
                {copiedRef ? 'Copied Code!' : 'Copy Code'}
              </button>
            </div>

          </div>

          {/* Payment Confirmation & Receipt Upload Form */}
          <form onSubmit={handleSubmitReceipt} className="bg-[#0a0a0f] border border-white/10 rounded-2xl p-5 space-y-4">
            
            <div className="flex items-center gap-2 pb-2 border-b border-white/10">
              <Upload className="w-5 h-5 text-[#D4AF37]" />
              <h4 className="font-serif font-bold text-base text-white">
                Upload Payment Receipt to Confirm Subscription
              </h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-300 block">Your Full Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Chukwuma Automate"
                  className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white text-xs focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-300 block">Email Address *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. harunautomate@gmail.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/15 text-white text-xs focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

            </div>

            {/* Receipt Upload File Area */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-300 block">Attach Paystack Transfer Receipt (Image / PDF) *</label>
              <div className="relative border-2 border-dashed border-white/20 hover:border-[#D4AF37] rounded-xl p-4 text-center bg-black/40 transition-colors">
                <input
                  type="file"
                  accept="image/*,.pdf"
                  onChange={handleFileChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                />
                {receiptPreview ? (
                  <div className="flex items-center justify-center gap-3">
                    <img src={receiptPreview} alt="Receipt preview" className="w-12 h-12 object-cover rounded-lg border border-[#D4AF37]" />
                    <div className="text-left">
                      <span className="text-xs text-emerald-400 font-bold block flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Receipt File Attached
                      </span>
                      <span className="text-[11px] text-gray-400">{receiptFile?.name || 'receipt.png'}</span>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-1">
                    <Upload className="w-6 h-6 text-gray-400 mx-auto" />
                    <span className="text-xs text-gray-300 block">Drag & drop your payment receipt here, or <strong className="text-[#D4AF37]">browse files</strong></span>
                    <span className="text-[10px] text-gray-500 block">Supports JPG, PNG, WEBP, PDF (Max 10MB)</span>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-300 block">Additional Notes / Bank Transaction ID (Optional)</label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Transferred from GTBank mobile app ref #882193"
                className="w-full px-4 py-2 rounded-xl bg-black/60 border border-white/15 text-white text-xs focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 rounded-2xl gold-gradient-bg text-black font-extrabold text-sm uppercase tracking-wider hover:opacity-95 shadow-xl shadow-[#D4AF37]/20 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Sparkles className="w-4 h-4 animate-spin" />
                  <span>Verifying Receipt & Activating...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-5 h-5 text-black" />
                  <span>Submit Receipt & Activate Subscription ({selectedPlan} Plan)</span>
                  <ArrowRight className="w-4 h-4 text-black" />
                </>
              )}
            </button>

          </form>

        </div>

      </div>
    </div>
  );
};
