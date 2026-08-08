import React, { useState } from 'react';
import { X, ShoppingBag, CreditCard, Send, CheckCircle2, ShieldCheck, Mail, Phone } from 'lucide-react';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedProduct: {
    title: string;
    price: string;
    type: string;
  } | null;
}

export const OrderModal: React.FC<OrderModalProps> = ({ isOpen, onClose, selectedProduct }) => {
  const [paymentMethod, setPaymentMethod] = useState<string>('Stripe');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen || !selectedProduct) return null;

  const paymentMethods = [
    { id: 'Credit Card', name: 'Credit Card', icon: '💳' },
    { id: 'Debit Card', name: 'Debit Card', icon: '💳' },
    { id: 'PayPal', name: 'PayPal', icon: '🅿️' },
    { id: 'Stripe', name: 'Stripe', icon: '⚡' },
    { id: 'Bank Transfer', name: 'Bank Transfer', icon: '🏦' },
    { id: 'Local Payment', name: 'Local Payment Methods', icon: '🌍' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Send data to FormSubmit (harunautomate@gmail.com)
      await fetch('https://formsubmit.co/ajax/harunautomate@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: `New Order Inquiry: ${selectedProduct.title} (${selectedProduct.price})`,
          Product_Title: selectedProduct.title,
          Product_Type: selectedProduct.type,
          Price: selectedProduct.price,
          Payment_Method: paymentMethod,
          Customer_Name: name,
          Customer_Email: email,
          Location: location,
          Notes: notes,
          Timestamp: new Date().toISOString()
        })
      });

      setIsSubmitting(false);
      setIsSubmitted(true);
    } catch (err) {
      console.error('FormSubmit error:', err);
      // Fallback: construct mailto link
      const mailtoUrl = `mailto:harunautomate@gmail.com?subject=${encodeURIComponent(`Order Inquiry: ${selectedProduct.title}`)}&body=${encodeURIComponent(
        `Hello Harun Automate,\n\nI would like to order:\nProduct: ${selectedProduct.title}\nPrice: ${selectedProduct.price}\nPayment Preference: ${paymentMethod}\n\nName: ${name}\nEmail: ${email}\nLocation: ${location}\nNotes: ${notes}`
      )}`;
      window.location.href = mailtoUrl;
      setIsSubmitting(false);
      setIsSubmitted(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-fadeIn overflow-y-auto">
      <div className="relative w-full max-w-lg bg-[#0c0c12] border border-[#D4AF37]/40 rounded-2xl overflow-hidden shadow-2xl my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 bg-[#121218] border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#D4AF37]" />
            <div>
              <h3 className="font-serif-luxury font-bold text-base text-white">
                ORDER INQUIRY & CHECKOUT
              </h3>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest">
                Direct Delivery via harunautomate@gmail.com
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form or Confirmation */}
        {isSubmitted ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] mx-auto animate-bounce">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="font-serif-luxury text-2xl font-bold text-white">
              INQUIRY TRANSMITTED!
            </h4>
            <p className="text-xs text-gray-300 leading-relaxed max-w-md mx-auto">
              Your order inquiry for <strong className="text-[#D4AF37]">{selectedProduct.title}</strong> has been sent directly to <strong className="text-white">harunautomate@gmail.com</strong>.
            </p>
            <p className="text-[11px] text-gray-400">
              Harun Automate or our executive fulfillment team will reply to <span className="text-white font-mono">{email}</span> within 12 hours with payment instructions and tracking details.
            </p>
            <div className="pt-4 flex justify-center">
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  onClose();
                }}
                className="px-6 py-2.5 rounded-full gold-gradient-bg text-black font-bold text-xs uppercase tracking-wider"
              >
                Close & Return
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {/* Summary Banner */}
            <div className="bg-[#161620] p-4 rounded-xl border border-[#D4AF37]/30 flex items-center justify-between">
              <div>
                <span className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-bold">
                  {selectedProduct.type}
                </span>
                <h4 className="font-serif-luxury font-bold text-base text-white">
                  {selectedProduct.title}
                </h4>
              </div>
              <span className="font-serif font-black text-xl gold-gradient-text">
                {selectedProduct.price}
              </span>
            </div>

            {/* Select Payment Option */}
            <div>
              <label className="block text-xs font-semibold text-gray-300 uppercase tracking-widest mb-2">
                Preferred Payment Method
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {paymentMethods.map((pm) => (
                  <button
                    key={pm.id}
                    type="button"
                    onClick={() => setPaymentMethod(pm.id)}
                    className={`flex items-center gap-2 p-2.5 rounded-xl border text-xs text-left transition-all ${
                      paymentMethod === pm.id
                        ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-white font-bold'
                        : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'
                    }`}
                  >
                    <span>{pm.icon}</span>
                    <span className="truncate">{pm.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Contact Details */}
            <div className="space-y-3">
              <div>
                <label className="block text-[11px] text-gray-400 uppercase tracking-wider mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alexander Mercer"
                  className="w-full px-3 py-2 rounded-xl bg-black/60 border border-white/10 text-white text-xs focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="block text-[11px] text-gray-400 uppercase tracking-wider mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@domain.com"
                  className="w-full px-3 py-2 rounded-xl bg-black/60 border border-white/10 text-white text-xs focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="block text-[11px] text-gray-400 uppercase tracking-wider mb-1">
                  Country / Shipping Address
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="City, Country"
                  className="w-full px-3 py-2 rounded-xl bg-black/60 border border-white/10 text-white text-xs focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="block text-[11px] text-gray-400 uppercase tracking-wider mb-1">
                  Special Instructions / Custom Trailer Notes
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Specify signed copy dedication or book trailer requirements..."
                  className="w-full px-3 py-2 rounded-xl bg-black/60 border border-white/10 text-white text-xs focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
            </div>

            {/* Security Guarantee Note */}
            <div className="flex items-center gap-2 p-3 rounded-xl bg-white/5 border border-white/5 text-[10px] text-gray-400">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span>
                Order requests are securely routed directly to <strong className="text-white">harunautomate@gmail.com</strong>.
              </span>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-full bg-white/5 text-gray-400 hover:text-white text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex items-center gap-2 px-6 py-2.5 rounded-full gold-gradient-bg text-black font-bold text-xs uppercase tracking-wider shadow-lg hover:opacity-95"
              >
                {isSubmitting ? (
                  <span>Transmitting...</span>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    Submit Order via Email
                  </>
                )}
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
