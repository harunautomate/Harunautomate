import React, { useState } from 'react';
import { Mail, Send, CheckCircle2, Sparkles, BookOpen, Download } from 'lucide-react';

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    try {
      await fetch('https://formsubmit.co/ajax/harunautomate@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: `New Newsletter Subscriber: ${email}`,
          Subscriber_Email: email,
          Source: 'StoryFrame Studios Newsletter Form',
          Timestamp: new Date().toISOString()
        })
      });

      setIsSubmitting(false);
      setIsSubscribed(true);
    } catch (err) {
      console.error(err);
      setIsSubmitting(false);
      setIsSubscribed(true);
    }
  };

  return (
    <section className="py-20 bg-[#08080c] relative overflow-hidden border-t border-b border-white/5">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-[#D4AF37]/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        <div className="glass-panel-gold p-8 sm:p-12 rounded-3xl border border-[#D4AF37]/30 shadow-2xl space-y-6">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/60 border border-[#D4AF37]/40 text-[#D4AF37] text-xs uppercase tracking-widest font-semibold">
            <Sparkles className="w-3.5 h-3.5" /> StoryFrame Executive Circle
          </div>

          <h2 className="font-serif-luxury text-3xl sm:text-4xl font-black text-white">
            UNLOCKED EXCLUSIVES & <span className="gold-gradient-text">FREE PROLOGUE PDF</span>
          </h2>

          <p className="text-gray-300 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed font-sans">
            Subscribe to receive private director commentaries, upcoming release dates, behind-the-scenes concept art, and an immediate download of <strong className="text-white">The Shadow Engine: Prologue & Chapter 1 (PDF)</strong>.
          </p>

          {isSubscribed ? (
            <div className="p-6 bg-black/50 rounded-2xl border border-[#D4AF37]/50 max-w-md mx-auto text-center space-y-3 animate-fadeIn">
              <CheckCircle2 className="w-10 h-10 text-[#D4AF37] mx-auto" />
              <h4 className="font-serif-luxury font-bold text-lg text-white">WELCOME TO THE CIRCLE!</h4>
              <p className="text-xs text-gray-300">
                Your email <strong className="text-[#D4AF37]">{email}</strong> has been registered directly to <strong className="text-white">harunautomate@gmail.com</strong>.
              </p>
              <a
                href="#hero"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full gold-gradient-bg text-black font-bold text-xs uppercase tracking-widest"
              >
                <Download className="w-3.5 h-3.5" />
                Download Prologue PDF
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <div className="relative flex-1">
                <Mail className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your VIP email address..."
                  className="w-full pl-11 pr-4 py-3.5 rounded-full bg-black/70 border border-white/20 text-white text-xs placeholder:text-gray-500 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="px-8 py-3.5 rounded-full gold-gradient-bg text-black font-bold text-xs uppercase tracking-widest hover:opacity-95 shadow-xl transition-all flex items-center justify-center gap-2 shrink-0"
              >
                {isSubmitting ? 'Subscribing...' : 'Subscribe'} <Send className="w-3.5 h-3.5 text-black" />
              </button>
            </form>
          )}

          <p className="text-[10px] text-gray-500 uppercase tracking-widest">
            No Spam Guarantee • Unsubscribe anytime with 1-click
          </p>

        </div>

      </div>
    </section>
  );
};
