import React, { useState } from 'react';
import { Mail, Send, Phone, MapPin, User, MessageSquare, CheckCircle2, Sparkles, ShieldCheck } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setIsSubmitting(true);

    try {
      // FormSubmit delivery directly to harunautomate@gmail.com
      const res = await fetch('https://formsubmit.co/ajax/harunautomate@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: subject || `New Website Inquiry from ${name}`,
          Name: name,
          Email: email,
          Subject: subject,
          Message: message,
          Timestamp: new Date().toISOString()
        })
      });

      setIsSubmitting(false);
      setIsSubmitted(true);
    } catch (err) {
      console.error('Contact form submission error:', err);
      // Fallback: construct direct mailto link
      const mailtoUrl = `mailto:harunautomate@gmail.com?subject=${encodeURIComponent(subject || 'Website Inquiry')}&body=${encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
      )}`;
      window.location.href = mailtoUrl;
      setIsSubmitting(false);
      setIsSubmitted(true);
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#08080c] relative border-t border-white/5">
      {/* Glow Effects */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-[#D4AF37]/10 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-[#D4AF37]/30 text-[#D4AF37] text-xs uppercase tracking-widest font-semibold">
            <Mail className="w-3.5 h-3.5" /> Direct Executive Contact
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-black text-white">
            GET IN <span className="gold-gradient-text">TOUCH</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-sans">
            Have a custom book trailer project, publishing inquiry, or press question? Reach out directly to Harun Automate.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Contact Info & WhatsApp */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="glass-panel-gold p-8 rounded-2xl border border-[#D4AF37]/30 space-y-6">
              <h3 className="font-serif-luxury font-bold text-xl text-white border-b border-white/10 pb-4">
                STORYFRAME STUDIOS DIRECTORY
              </h3>

              <div className="space-y-5">
                {/* Email Direct */}
                <a
                  href="mailto:harunautomate@gmail.com"
                  className="flex items-start gap-4 p-4 rounded-xl bg-black/40 border border-white/10 hover:border-[#D4AF37] transition-all group"
                >
                  <div className="w-10 h-10 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] group-hover:scale-110 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Official Email</p>
                    <p className="text-sm font-semibold text-white group-hover:text-[#D4AF37] transition-colors font-mono">
                      harunautomate@gmail.com
                    </p>
                    <p className="text-[10px] text-gray-400 mt-0.5">Submissions delivered directly to inbox</p>
                  </div>
                </a>

                {/* WhatsApp Direct */}
                <a
                  href="https://wa.me/2348101628877?text=Hello%20Harun%20Automate%2C%20I%20want%20to%20inquire%20about%20StoryFrame%20Studios"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-4 rounded-xl bg-black/40 border border-white/10 hover:border-[#D4AF37] transition-all group"
                >
                  <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">WhatsApp Hotline</p>
                    <p className="text-sm font-semibold text-white group-hover:text-emerald-400 transition-colors font-mono">
                      +2348101628877
                    </p>
                    <p className="text-[10px] text-gray-400 mt-0.5">Instant message support 24/7</p>
                  </div>
                </a>

                {/* Founder / Username */}
                <div className="flex items-start gap-4 p-4 rounded-xl bg-black/40 border border-white/10">
                  <div className="w-10 h-10 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37]">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Founder / Brand Handle</p>
                    <p className="text-sm font-semibold text-white font-mono">
                      StoryFrameAutomate
                    </p>
                    <p className="text-[10px] text-gray-400 mt-0.5">Harun Automate</p>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex items-center gap-2 text-[10px] text-gray-400">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                <span>Response turnaround guaranteed within 12 hours.</span>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form with FormSubmit Integration */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-8 sm:p-10 rounded-2xl border border-white/10 shadow-xl">
              
              <h3 className="font-serif-luxury font-bold text-2xl text-white mb-2">
                SEND A DIRECT MESSAGE
              </h3>
              <p className="text-xs text-gray-400 mb-6 font-sans">
                Form submissions are routed instantly to <strong className="text-white">harunautomate@gmail.com</strong> using FormSubmit technology.
              </p>

              {isSubmitted ? (
                <div className="p-8 text-center space-y-4 bg-black/40 rounded-xl border border-[#D4AF37]/40 animate-fadeIn">
                  <CheckCircle2 className="w-12 h-12 text-[#D4AF37] mx-auto animate-bounce" />
                  <h4 className="font-serif-luxury font-bold text-xl text-white">
                    MESSAGE TRANSMITTED!
                  </h4>
                  <p className="text-xs text-gray-300 leading-relaxed">
                    Thank you, <strong className="text-[#D4AF37]">{name}</strong>. Your message has been sent directly to <strong className="text-white">harunautomate@gmail.com</strong>.
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setName('');
                      setEmail('');
                      setSubject('');
                      setMessage('');
                    }}
                    className="px-6 py-2 rounded-full gold-gradient-bg text-black font-bold text-xs uppercase tracking-wider"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] text-gray-300 uppercase tracking-wider font-semibold mb-1">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Victor Vance"
                        className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/15 text-white text-xs placeholder:text-gray-600 focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] text-gray-300 uppercase tracking-wider font-semibold mb-1">
                        Your Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="victor@studio.com"
                        className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/15 text-white text-xs placeholder:text-gray-600 focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] text-gray-300 uppercase tracking-wider font-semibold mb-1">
                      Subject
                    </label>
                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="e.g. 4K Book Trailer Production Inquiry"
                      className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/15 text-white text-xs placeholder:text-gray-600 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-gray-300 uppercase tracking-wider font-semibold mb-1">
                      Your Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your detailed inquiry here..."
                      className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/15 text-white text-xs placeholder:text-gray-600 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl gold-gradient-bg text-black font-bold text-xs uppercase tracking-widest hover:opacity-95 shadow-xl transition-all flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <span>Sending to harunautomate@gmail.com...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-black" />
                        Send Submission to Inbox
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
