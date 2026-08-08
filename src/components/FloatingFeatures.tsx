import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, Bot, Phone, Minimize2, ExternalLink } from 'lucide-react';
import { ChatMessage } from '../types';

export const FloatingFeatures: React.FC = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      role: 'assistant',
      content: 'Welcome to StoryFrame Studios! I am your AI Concierge. How may I assist you with Harun Automate\'s books, 4K trailer packages, or publishing services today?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isChatOpen) {
      scrollToBottom();
    }
  }, [messages, isChatOpen]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userText = input.trim();
    setInput('');

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userText,
          history: messages.map((m) => ({ role: m.role, content: m.content }))
        })
      });

      const data = await response.json();
      const botReply = data.reply || "Thank you for reaching out to StoryFrame Studios. You can contact Harun Automate directly at harunautomate@gmail.com or WhatsApp +2348101628877!";

      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: botReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error('Chat error:', err);
      const fallbackMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'StoryFrame Concierge is available 24/7. You can also contact Harun Automate directly via email: harunautomate@gmail.com or WhatsApp: +2348101628877!',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 pointer-events-none">
      
      {/* AI CHATBOT CONTAINER MODAL */}
      {isChatOpen && (
        <div className="pointer-events-auto w-80 sm:w-96 bg-[#0c0c12]/95 backdrop-blur-xl border border-[#D4AF37]/40 rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[480px] animate-fadeIn">
          
          {/* Header */}
          <div className="bg-[#121218] p-3.5 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full gold-gradient-bg flex items-center justify-center text-black">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-serif-luxury font-bold text-xs text-white flex items-center gap-1">
                  STORYFRAME <span className="gold-gradient-text text-[10px]">AI CONCIERGE</span>
                </h4>
                <p className="text-[9px] text-gray-400">Powered by Gemini AI • StoryFrame Studios</p>
              </div>
            </div>

            <button
              onClick={() => setIsChatOpen(false)}
              className="p-1 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 p-3.5 overflow-y-auto space-y-3 text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.role === 'assistant' && (
                  <div className="w-6 h-6 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/50 flex items-center justify-center text-[#D4AF37] shrink-0 mt-0.5">
                    <Sparkles className="w-3 h-3" />
                  </div>
                )}

                <div
                  className={`max-w-[82%] p-3 rounded-2xl leading-relaxed ${
                    msg.role === 'user'
                      ? 'gold-gradient-bg text-black font-medium rounded-tr-none'
                      : 'bg-[#161622] text-gray-200 border border-white/10 rounded-tl-none'
                  }`}
                >
                  <p>{msg.content}</p>
                  <span className={`block text-[8px] mt-1 text-right ${msg.role === 'user' ? 'text-black/60' : 'text-gray-500'}`}>
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex items-center gap-2 text-gray-400 text-xs italic p-2">
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] animate-spin" />
                <span>StoryFrame Concierge is thinking...</span>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input Form */}
          <form onSubmit={handleSendMessage} className="p-2.5 bg-[#0a0a0f] border-t border-white/10 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about books, trailers, or pricing..."
              className="flex-1 px-3 py-2 rounded-full bg-black/60 border border-white/15 text-white text-xs placeholder:text-gray-500 focus:outline-none focus:border-[#D4AF37]"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="p-2 rounded-full gold-gradient-bg text-black hover:opacity-90 disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}

      {/* FLOATING ACTION BUTTONS STACK (ALWAYS VISIBLE) */}
      <div className="pointer-events-auto flex flex-col items-center gap-3">
        
        {/* WHATSAPP FLOATING BUTTON */}
        <a
          href="https://wa.me/2348101628877?text=Hello%20StoryFrame%20Studios%2C%20I%20am%20interested%20in%20your%20books%20and%20trailer%20services!"
          target="_blank"
          rel="noopener noreferrer"
          title="Chat on WhatsApp (+2348101628877)"
          className="w-13 h-13 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white shadow-2xl flex items-center justify-center transition-all hover:scale-110 group border border-emerald-300/40 relative"
        >
          {/* Ripple Ring */}
          <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-25" />
          <Phone className="w-6 h-6 fill-white text-white group-hover:rotate-12 transition-transform" />
          
          {/* Tooltip on hover */}
          <span className="absolute right-16 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-md bg-black/90 text-white text-[10px] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity border border-white/10 pointer-events-none">
            WhatsApp Hotline (+2348101628877)
          </span>
        </a>

        {/* AI CHATBOT TRIGGER BUTTON */}
        <button
          onClick={() => setIsChatOpen(!isChatOpen)}
          title="Open AI Concierge Chatbot"
          className="w-13 h-13 rounded-full gold-gradient-bg text-black shadow-2xl flex items-center justify-center transition-all hover:scale-110 group border border-[#D4AF37]/50 relative"
        >
          {isChatOpen ? (
            <Minimize2 className="w-6 h-6 text-black" />
          ) : (
            <>
              <Bot className="w-6 h-6 text-black group-hover:rotate-12 transition-transform" />
              {/* Badge */}
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 border-2 border-black flex items-center justify-center text-[9px] font-bold text-white">
                1
              </span>
            </>
          )}

          {/* Tooltip on hover */}
          <span className="absolute right-16 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-md bg-black/90 text-[#D4AF37] text-[10px] font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity border border-[#D4AF37]/30 pointer-events-none">
            AI Assistant Chatbot
          </span>
        </button>

      </div>

    </div>
  );
};
