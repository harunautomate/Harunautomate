import React, { useState } from 'react';
import { RotateCw, BookOpen, Sparkles, Eye } from 'lucide-react';

interface Book3DViewerProps {
  onOpenSample: () => void;
  onOpenStore: () => void;
}

export const Book3DViewer: React.FC<Book3DViewerProps> = ({ onOpenSample, onOpenStore }) => {
  const [rotation, setRotation] = useState({ x: 12, y: -25 });
  const [isSpinning, setIsSpinning] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleRotatePreset = (preset: 'front' | 'spine' | 'back' | 'spin') => {
    if (preset === 'front') setRotation({ x: 5, y: -10 });
    if (preset === 'spine') setRotation({ x: 5, y: -85 });
    if (preset === 'back') setRotation({ x: 5, y: 170 });
    if (preset === 'spin') {
      setIsSpinning(!isSpinning);
    }
  };

  return (
    <div className="relative w-full max-w-md mx-auto py-8 flex flex-col items-center">
      {/* Glow Backdrop */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#D4AF37]/20 via-[#996515]/10 to-transparent blur-3xl rounded-full opacity-60 pointer-events-none" />

      {/* 3D Container Stage */}
      <div
        className="perspective-1000 relative w-64 h-96 sm:w-72 sm:h-[420px] cursor-grab active:cursor-grabbing my-4"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* The 3D Book Object */}
        <div
          className={`w-full h-full transform-style-3d transition-transform duration-700 ease-out ${
            isSpinning ? 'animate-[spin_12s_linear_infinite]' : ''
          }`}
          style={{
            transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
          }}
        >
          {/* FRONT COVER */}
          <div
            className="absolute inset-0 rounded-r-md overflow-hidden bg-[#0d0d12] border border-[#D4AF37]/40 shadow-[0_20px_50px_rgba(0,0,0,0.9)] flex flex-col justify-between p-6 select-none"
            style={{
              transform: 'translateZ(20px)',
              backgroundImage: `radial-gradient(circle at 50% 30%, rgba(212, 175, 55, 0.15), transparent 70%), url('https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            {/* Dark overlay for readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/90 z-0" />

            <div className="relative z-10 flex justify-between items-start">
              <span className="inline-block px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest bg-[#D4AF37] text-black">
                #1 Bestseller Edition
              </span>
              <Sparkles className="w-5 h-5 text-[#D4AF37] animate-pulse" />
            </div>

            <div className="relative z-10 my-auto text-center">
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#D4AF37] mb-2 font-medium">
                StoryFrame Studios Originals
              </p>
              <h3 className="font-serif-luxury text-2xl sm:text-3xl font-black tracking-wide text-white drop-shadow-md">
                THE SHADOW <br />
                <span className="gold-gradient-text">ENGINE</span>
              </h3>
              <div className="w-12 h-[1px] bg-[#D4AF37] mx-auto my-3" />
              <p className="text-xs text-gray-300 italic font-serif">
                A Cinematic Masterpiece of AI & Destiny
              </p>
            </div>

            <div className="relative z-10 text-center border-t border-white/10 pt-3">
              <p className="text-[11px] font-semibold tracking-widest uppercase text-white">
                HARUN AUTOMATE
              </p>
              <p className="text-[9px] text-[#D4AF37]">FOREWORD BY HOLLYWOOD DIRECTORS</p>
            </div>
          </div>

          {/* BOOK SPINE (Left Side 3D thickness) */}
          <div
            className="absolute top-0 bottom-0 left-0 w-[40px] bg-[#0d0d12] border-l border-r border-[#D4AF37]/40 flex flex-col justify-between items-center py-6 select-none"
            style={{
              transform: 'rotateY(-90deg) translateZ(20px)',
              transformOrigin: 'left center',
            }}
          >
            <span className="text-[8px] uppercase tracking-widest text-[#D4AF37] rotate-90 my-2 font-semibold">
              STORYFRAME
            </span>
            <span className="text-xs font-serif-luxury font-bold text-white tracking-widest rotate-90 whitespace-nowrap my-auto gold-gradient-text">
              THE SHADOW ENGINE • HARUN AUTOMATE
            </span>
            <div className="w-4 h-4 rounded-full border border-[#D4AF37]/50 flex items-center justify-center my-2">
              <span className="text-[7px] text-[#D4AF37]">SF</span>
            </div>
          </div>

          {/* BACK COVER */}
          <div
            className="absolute inset-0 rounded-l-md bg-[#0a0a0e] border border-[#D4AF37]/30 p-6 flex flex-col justify-between text-left select-none"
            style={{
              transform: 'rotateY(180deg) translateZ(20px)',
            }}
          >
            <div>
              <p className="text-[9px] uppercase tracking-widest text-[#D4AF37] font-bold mb-1">
                PRAISE FOR THE SHADOW ENGINE
              </p>
              <p className="text-xs text-gray-300 italic mb-4 leading-relaxed">
                "Unapologetically cinematic. Harun Automate has constructed a terrifyingly plausible world that reads like a Nolan masterpiece."
              </p>
              <p className="text-[10px] text-gray-400 font-semibold">— NEW YORK TIMES FILM REVIEW</p>
            </div>

            <div className="my-auto py-2 border-y border-white/10">
              <p className="text-[10px] text-gray-300 leading-snug">
                When an autonomous quantum network awakens in secret, creator Harun Automate must execute the ultimate override before human free will is archived forever.
              </p>
            </div>

            <div className="flex justify-between items-end text-[9px] text-gray-400">
              <span>ISBN 978-0-99812-3</span>
              <span className="font-bold text-[#D4AF37]">$24.99 USD</span>
            </div>
          </div>

          {/* PAGE EDGES (Right 3D Page Stack) */}
          <div
            className="absolute top-1 bottom-1 right-0 w-[38px] bg-[#e8e4d9] shadow-inner"
            style={{
              transform: 'rotateY(90deg) translateZ(250px)',
              transformOrigin: 'right center',
              backgroundImage: 'repeating-linear-gradient(90deg, #d8d4c9, #d8d4c9 2px, #f4f0e6 2px, #f4f0e6 4px)',
            }}
          />
        </div>
      </div>

      {/* Interactive Rotation Controls */}
      <div className="flex items-center justify-center gap-2 mt-4 z-20">
        <button
          onClick={() => handleRotatePreset('front')}
          className="px-3 py-1.5 rounded-full bg-white/5 hover:bg-[#D4AF37]/20 border border-white/10 hover:border-[#D4AF37] text-[11px] text-gray-300 hover:text-white transition-all flex items-center gap-1"
        >
          <Eye className="w-3 h-3 text-[#D4AF37]" /> Front
        </button>
        <button
          onClick={() => handleRotatePreset('spine')}
          className="px-3 py-1.5 rounded-full bg-white/5 hover:bg-[#D4AF37]/20 border border-white/10 hover:border-[#D4AF37] text-[11px] text-gray-300 hover:text-white transition-all"
        >
          Spine
        </button>
        <button
          onClick={() => handleRotatePreset('back')}
          className="px-3 py-1.5 rounded-full bg-white/5 hover:bg-[#D4AF37]/20 border border-white/10 hover:border-[#D4AF37] text-[11px] text-gray-300 hover:text-white transition-all"
        >
          Back
        </button>
        <button
          onClick={() => handleRotatePreset('spin')}
          className={`px-3 py-1.5 rounded-full border text-[11px] transition-all flex items-center gap-1 ${
            isSpinning
              ? 'bg-[#D4AF37] text-black border-[#D4AF37] font-semibold'
              : 'bg-white/5 border-white/10 text-gray-300 hover:text-white'
          }`}
        >
          <RotateCw className={`w-3 h-3 ${isSpinning ? 'animate-spin' : ''}`} /> 360° Spin
        </button>
      </div>

      {/* Quick Action Triggers */}
      <div className="flex items-center gap-3 mt-4">
        <button
          onClick={onOpenSample}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-[#D4AF37]/40 text-white text-xs font-medium transition-all"
        >
          <BookOpen className="w-3.5 h-3.5 text-[#D4AF37]" />
          Read Sample Chapter
        </button>
        <button
          onClick={onOpenStore}
          className="flex items-center gap-2 px-4 py-2 rounded-full gold-gradient-bg text-black font-semibold text-xs tracking-wider transition-all shadow-md hover:shadow-[#D4AF37]/40"
        >
          Get Hardcover
        </button>
      </div>
    </div>
  );
};
