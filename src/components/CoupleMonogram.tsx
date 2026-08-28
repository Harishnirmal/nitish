import React from 'react';
import confetti from 'canvas-confetti';

interface CoupleMonogramProps {
  variant?: 'medallion' | 'crest' | 'badge';
  interactive?: boolean;
  className?: string;
  onHeartClick?: () => void;
}

export function CoupleMonogram({
  variant = 'medallion',
  interactive = true,
  className = '',
  onHeartClick,
}: CoupleMonogramProps) {

  const triggerHeartBurst = (e: React.MouseEvent) => {
    e.stopPropagation();
    onHeartClick?.();

    if (!interactive) return;

    // Trigger romantic hearts and gold sparkle confetti
    confetti({
      particleCount: 28,
      spread: 55,
      origin: {
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      },
      colors: ['#FF6F61', '#E63946', '#D6A84F', '#FFEAA7', '#FF9EAA'],
      scalar: 1.1,
      disableForReducedMotion: true,
    });
  };

  if (variant === 'crest') {
    return (
      <div 
        onClick={triggerHeartBurst}
        title="Nitish & Swathy — Click for love"
        className={`group relative inline-flex flex-col items-center select-none ${interactive ? 'cursor-pointer' : ''} ${className}`}
      >
        {/* ROYAL GOLDEN CREST WITH LAUREL AND N ❤️ S */}
        <div className="relative flex items-center justify-center">
          {/* Subtle halo glow on hover */}
          <div className="absolute inset-0 rounded-full bg-[#D6A84F]/25 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          
          <div className="relative px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#FFFDF9] via-[#FFF5E6] to-[#FFFDF9] border border-[#D6A84F]/70 shadow-xs flex items-center gap-2 group-hover:border-[#D6A84F] group-hover:scale-105 transition-all">
            {/* MINI LAUREL FLOURISH LEFT */}
            <svg className="w-3.5 h-3.5 text-[#D6A84F]" viewBox="0 0 24 24" fill="none">
              <path d="M7 19C4 16 3 12 5 7C7 10 10 11 12 12C10 14 9 17 7 19Z" fill="currentColor" fillOpacity="0.8" />
              <path d="M12 21C11 18 11 15 13 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>

            {/* N ❤️ S INLINE */}
            <div className="flex items-center gap-1.5 font-serif-luxury tracking-widest text-[#542A5E] font-bold text-sm sm:text-base">
              <span className="text-[#542A5E]">N</span>
              <span className="inline-block text-[#E63946] transform group-hover:scale-125 transition-transform duration-200 animate-pulse">
                ❤️
              </span>
              <span className="text-[#542A5E]">S</span>
            </div>

            {/* MINI LAUREL FLOURISH RIGHT */}
            <svg className="w-3.5 h-3.5 text-[#D6A84F] -scale-x-100" viewBox="0 0 24 24" fill="none">
              <path d="M7 19C4 16 3 12 5 7C7 10 10 11 12 12C10 14 9 17 7 19Z" fill="currentColor" fillOpacity="0.8" />
              <path d="M12 21C11 18 11 15 13 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        <span className="text-[9px] uppercase tracking-[0.25em] text-[#D6A84F] font-bold mt-1 opacity-90">
          NITISH & SWATHY
        </span>
      </div>
    );
  }

  if (variant === 'badge') {
    return (
      <button
        type="button"
        onClick={triggerHeartBurst}
        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF8ED] border border-[#D6A84F]/60 text-xs font-serif-luxury font-bold tracking-widest text-[#542A5E] hover:border-[#D6A84F] hover:shadow-xs transition-all ${className}`}
      >
        <span>N</span>
        <span className="text-[#E63946] animate-pulse">❤️</span>
        <span>S</span>
      </button>
    );
  }

  // DEFAULT: ORNATE SCULPTED COUPLE MEDALLION (CENTERPIECE)
  return (
    <div 
      onClick={triggerHeartBurst}
      title="Nitish ❤️ Swathy — Tap for love"
      className={`group relative inline-flex flex-col items-center select-none ${interactive ? 'cursor-pointer' : ''} ${className}`}
    >
      {/* AMBIENT GLOW LAYER */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#D6A84F]/30 via-[#FF6F61]/25 to-[#D6A84F]/30 blur-lg opacity-40 group-hover:opacity-100 group-hover:scale-125 transition-all duration-300 pointer-events-none" />

      {/* MEDALLION CONTAINER */}
      <div className="relative px-5 py-2.5 sm:px-6 sm:py-3 rounded-full bg-gradient-to-b from-[#FFFDF9] via-[#FFF7EC] to-[#FFF1DE] border-2 border-[#D6A84F] shadow-[0_4px_16px_-2px_rgba(214,168,79,0.35),0_0_0_1px_rgba(255,255,255,0.8)_inset] group-hover:scale-105 group-active:scale-95 transition-all duration-200">
        
        {/* BEADED INNER GOLDEN RIM */}
        <div className="absolute inset-1 rounded-full border border-[#D6A84F]/40 border-dashed pointer-events-none" />

        {/* ORNATE CONTENT ROW: N ❤️ S */}
        <div className="relative z-10 flex items-center justify-center gap-2 sm:gap-2.5">
          
          {/* GROOM INITIAL "N" */}
          <span className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#542A5E] tracking-tight drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)]">
            N
          </span>

          {/* RADIANT PULSING RUBY HEART */}
          <div className="relative flex items-center justify-center px-1">
            {/* Pulsing heart ring glow */}
            <span className="absolute w-6 h-6 rounded-full bg-[#FF6F61]/25 animate-ping pointer-events-none" />
            
            {/* Heart Icon / Symbol */}
            <span 
              className="text-xl sm:text-2xl text-[#E63946] inline-block transform group-hover:scale-130 transition-transform duration-200 drop-shadow-[0_2px_6px_rgba(230,57,70,0.5)]"
              style={{
                animation: 'heartbeat 2.2s infinite ease-in-out',
              }}
            >
              ❤️
            </span>
          </div>

          {/* BRIDE INITIAL "S" */}
          <span className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#542A5E] tracking-tight drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)]">
            S
          </span>

        </div>

        {/* BOTTOM TINY SUB-TEXT: TOGETHER FOREVER */}
        <div className="relative z-10 -mt-0.5 text-center">
          <span className="text-[8px] sm:text-[9px] font-sans-clean font-bold tracking-[0.25em] text-[#D6A84F] uppercase">
            FOREVER & ALWAYS
          </span>
        </div>

      </div>

      {/* FLOATING SUBTLE SPARKLE MOTIF */}
      <div className="absolute -top-2 -right-1 text-xs text-[#D6A84F] animate-bounce pointer-events-none opacity-80 group-hover:opacity-100">
        ✨
      </div>
      <div className="absolute -bottom-1 -left-1 text-[10px] text-[#FF6F61] pointer-events-none opacity-80 group-hover:opacity-100">
        💖
      </div>

    </div>
  );
}
