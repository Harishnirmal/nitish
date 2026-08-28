import React from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, Calendar, Clock, MapPin } from 'lucide-react';
import { EVENT_DATA } from '../types';
import { useTheme } from '../context/ThemeContext';

/**
 * Handcrafted Royal Indian Auspicious Toran Arch
 * Features central sacred Kalasam with coconut & mango leaves,
 * twin golden radiating diyas (lamps), and auspicious floral garlands.
 */
export function RoyalToranArch({ className = '' }: { className?: string }) {
  return (
    <div className={`relative w-full flex flex-col items-center select-none ${className}`}>
      <svg 
        className="w-full max-w-[340px] sm:max-w-[380px] h-12 sm:h-14 text-[#D6A84F]" 
        viewBox="0 0 380 56" 
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="goldGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C4953B" stopOpacity="0.3" />
            <stop offset="25%" stopColor="#E5C158" />
            <stop offset="50%" stopColor="#FFF2B2" />
            <stop offset="75%" stopColor="#E5C158" />
            <stop offset="100%" stopColor="#C4953B" stopOpacity="0.3" />
          </linearGradient>
          <linearGradient id="kalasamGold" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFF2B2" />
            <stop offset="60%" stopColor="#D6A84F" />
            <stop offset="100%" stopColor="#996515" />
          </linearGradient>
          <linearGradient id="flameGrad" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#FF6F61" />
            <stop offset="60%" stopColor="#FFAA00" />
            <stop offset="100%" stopColor="#FFF275" />
          </linearGradient>
        </defs>

        {/* TOP ARCH FLOURISH */}
        <path 
          d="M20 28 C70 12, 130 18, 170 20 C180 20.5, 185 20.5, 190 20.5 C195 20.5, 200 20.5, 210 20 C250 18, 310 12, 360 28" 
          stroke="url(#goldGrad1)" 
          strokeWidth="1.8" 
          strokeLinecap="round" 
        />
        <path 
          d="M40 33 C85 20, 140 25, 175 26.5 M205 26.5 C240 25, 295 20, 340 33" 
          stroke="#D6A84F" 
          strokeWidth="0.8" 
          strokeDasharray="2 3" 
          strokeOpacity="0.8" 
        />

        {/* HANGING PEARL DROPS (Left side) */}
        <circle cx="50" cy="35" r="2.2" fill="#D6A84F" />
        <circle cx="50" cy="40" r="1.3" fill="#D6A84F" fillOpacity="0.6" />
        <circle cx="85" cy="27" r="2.4" fill="#D6A84F" />
        <circle cx="85" cy="33" r="1.4" fill="#D6A84F" fillOpacity="0.6" />
        <circle cx="120" cy="23" r="2.2" fill="#D6A84F" />
        <circle cx="120" cy="29" r="1.3" fill="#D6A84F" fillOpacity="0.6" />
        <circle cx="155" cy="23" r="2.5" fill="#D6A84F" />

        {/* HANGING PEARL DROPS (Right side) */}
        <circle cx="225" cy="23" r="2.5" fill="#D6A84F" />
        <circle cx="260" cy="23" r="2.2" fill="#D6A84F" />
        <circle cx="260" cy="29" r="1.3" fill="#D6A84F" fillOpacity="0.6" />
        <circle cx="295" cy="27" r="2.4" fill="#D6A84F" />
        <circle cx="295" cy="33" r="1.4" fill="#D6A84F" fillOpacity="0.6" />
        <circle cx="330" cy="35" r="2.2" fill="#D6A84F" />
        <circle cx="330" cy="40" r="1.3" fill="#D6A84F" fillOpacity="0.6" />

        {/* LEFT DIYA (SACRED LAMP) */}
        <g transform="translate(18, 24)">
          <ellipse cx="6" cy="11" rx="7" ry="3.5" fill="url(#kalasamGold)" />
          <path d="M1 11 C2 15 10 15 11 11 Z" fill="#996515" />
          {/* Flame */}
          <path d="M6 10 C4 7 5 3 6 1 C7 3 8 7 6 10 Z" fill="url(#flameGrad)" />
          <circle cx="6" cy="6" r="1.5" fill="#FFF" />
        </g>

        {/* RIGHT DIYA (SACRED LAMP) */}
        <g transform="translate(348, 24)">
          <ellipse cx="6" cy="11" rx="7" ry="3.5" fill="url(#kalasamGold)" />
          <path d="M1 11 C2 15 10 15 11 11 Z" fill="#996515" />
          {/* Flame */}
          <path d="M6 10 C4 7 5 3 6 1 C7 3 8 7 6 10 Z" fill="url(#flameGrad)" />
          <circle cx="6" cy="6" r="1.5" fill="#FFF" />
        </g>

        {/* CENTER AUSPICIOUS KALASAM WITH COCONUT & MANGO LEAVES */}
        <g transform="translate(190, 24)">
          {/* Halo Glow */}
          <circle cx="0" cy="0" r="16" fill="#FFE58F" fillOpacity="0.25" filter="blur(3px)" />

          {/* Mango Leaves radiating out */}
          <path d="M0 -7 C-6 -14 -12 -12 -14 -7 C-10 -7 -4 -4 0 -7 Z" fill="#2E7D32" fillOpacity="0.8" />
          <path d="M0 -7 C6 -14 12 -12 14 -7 C10 -7 4 -4 0 -7 Z" fill="#2E7D32" fillOpacity="0.8" />
          <path d="M0 -7 C-4 -17 0 -22 0 -22 C0 -22 4 -17 0 -7 Z" fill="#388E3C" />

          {/* Sacred Coconut with Tilak */}
          <circle cx="0" cy="-9" r="6" fill="#8D5B28" />
          <circle cx="0" cy="-9" r="1.8" fill="#FF4D4D" />

          {/* Kalasam Pot Body */}
          <path 
            d="M-5 -4 C-8 0 -9 7 -7 11 C-5 14 5 14 7 11 C9 7 8 0 5 -4 C3 -5 -3 -5 -5 -4 Z" 
            fill="url(#kalasamGold)" 
            stroke="#8B6508" 
            strokeWidth="0.8" 
          />
          {/* Kalasam Rim and decorative band */}
          <ellipse cx="0" cy="-4" rx="5.5" ry="1.5" fill="#FFF2B2" stroke="#8B6508" strokeWidth="0.5" />
          <path d="M-6 4 C-2 6 2 6 6 4" stroke="#FF6F61" strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="0" cy="4" r="1" fill="#FFF" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Intricate Royal Indian Temple Filigree Corner Bracket
 * Used on all four corners of the luxury invitation card.
 */
export function RoyalCornerOrnament({ 
  position 
}: { 
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' 
}) {
  const rotationClass = {
    'top-left': '',
    'top-right': 'rotate-90',
    'bottom-left': '-rotate-90',
    'bottom-right': 'rotate-180',
  }[position];

  const positionClass = {
    'top-left': 'top-2.5 left-2.5 sm:top-3.5 sm:left-3.5',
    'top-right': 'top-2.5 right-2.5 sm:top-3.5 sm:right-3.5',
    'bottom-left': 'bottom-2.5 left-2.5 sm:bottom-3.5 sm:left-3.5',
    'bottom-right': 'bottom-2.5 right-2.5 sm:bottom-3.5 sm:right-3.5',
  }[position];

  return (
    <div className={`absolute ${positionClass} ${rotationClass} pointer-events-none z-20 select-none`}>
      <svg 
        className="w-8 h-8 sm:w-10 sm:h-10 text-[#D6A84F]" 
        viewBox="0 0 48 48" 
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`cornerGold_${position}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF0AA" />
            <stop offset="50%" stopColor="#D6A84F" />
            <stop offset="100%" stopColor="#996515" />
          </linearGradient>
        </defs>

        {/* Outer Corner Frame with Double Bevel */}
        <path 
          d="M3 32 V12 C3 7.03 7.03 3 12 3 H32" 
          stroke={`url(#cornerGold_${position})`} 
          strokeWidth="2.2" 
          strokeLinecap="round" 
        />
        <path 
          d="M7 26 V14 C7 10.13 10.13 7 14 7 H26" 
          stroke="#D6A84F" 
          strokeWidth="1" 
          strokeLinecap="round" 
          strokeDasharray="2 2"
          strokeOpacity="0.8" 
        />

        {/* Diagonally Pointing Flourish & Lotus Petal */}
        <path 
          d="M3 3 L16 16" 
          stroke={`url(#cornerGold_${position})`} 
          strokeWidth="1.6" 
          strokeLinecap="round" 
        />
        <path 
          d="M16 16 C18 12 22 10 26 10 C22 14 20 18 16 16 Z" 
          fill="#D6A84F" 
          fillOpacity="0.6" 
        />
        <path 
          d="M16 16 C12 18 10 22 10 26 C14 22 18 20 16 16 Z" 
          fill="#D6A84F" 
          fillOpacity="0.6" 
        />

        {/* Central Pearl / Gem Inset */}
        <circle cx="14" cy="14" r="3.2" fill={`url(#cornerGold_${position})`} />
        <circle cx="14" cy="14" r="1.6" fill="#FFFDF9" />

        {/* Delicate Pearl Accents Along Arm */}
        <circle cx="28" cy="5" r="1.8" fill="#D6A84F" />
        <circle cx="34" cy="5" r="1.2" fill="#D6A84F" />
        <circle cx="5" cy="28" r="1.8" fill="#D6A84F" />
        <circle cx="5" cy="34" r="1.2" fill="#D6A84F" />
      </svg>
    </div>
  );
}

/**
 * Intertwined Golden Engagement Rings Centerpiece with Solitaire Diamond
 * Placed gracefully between Groom and Bride.
 */
export function IntertwinedRingsMedallion({
  className = '',
  interactive = true,
}: {
  className?: string;
  interactive?: boolean;
}) {
  const { isDark } = useTheme();

  const triggerSparkles = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!interactive) return;

    confetti({
      particleCount: 28,
      spread: 55,
      origin: {
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      },
      colors: ['#D6A84F', '#FFF2B2', '#FF6F61', '#FFB38A'],
      scalar: 1.1,
      disableForReducedMotion: true,
    });
  };

  return (
    <div
      onClick={triggerSparkles}
      title="Engagement Rings — Tap for sparkles"
      className={`group relative inline-flex items-center justify-center select-none ${
        interactive ? 'cursor-pointer' : ''
      } ${className}`}
    >
      {/* Radiant ambient glow on hover */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#D6A84F]/30 via-[#FFEAA7]/40 to-[#D6A84F]/30 blur-md opacity-40 group-hover:opacity-100 group-hover:scale-125 transition-all duration-300 pointer-events-none" />

      {/* RING SYMBOL EMBLEM */}
      <div className={`relative px-4 py-1.5 sm:px-5 sm:py-2 rounded-full border transition-all duration-300 shadow-xs group-hover:scale-105 group-active:scale-95 flex items-center justify-center ${
        isDark
          ? 'bg-gradient-to-b from-[#220F35] via-[#2A1341] to-[#1C0D2C] border-[#D6A84F]/70 shadow-[0_2px_12px_rgba(0,0,0,0.5),0_0_0_1px_rgba(214,168,79,0.3)_inset] group-hover:border-[#FFE58F]'
          : 'bg-gradient-to-b from-[#FFFDF9] via-[#FFF8EC] to-[#FFF1DD] border-[#D6A84F]/70 shadow-[0_2px_12px_rgba(84,42,94,0.08),0_0_0_1px_rgba(255,255,255,0.8)_inset] group-hover:border-[#D6A84F]'
      }`}>
        
        {/* INTERTWINED ENGAGEMENT RINGS SVG - RING SYMBOL ONLY */}
        <div className="relative flex items-center justify-center">
          <svg 
            className="w-10 h-8 sm:w-11 sm:h-9 drop-shadow-[0_2px_5px_rgba(214,168,79,0.45)] transform group-hover:rotate-3 transition-transform duration-300" 
            viewBox="0 0 56 46" 
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="ringGoldLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFF4BC" />
                <stop offset="40%" stopColor="#D6A84F" />
                <stop offset="100%" stopColor="#8A5A00" />
              </linearGradient>
              <linearGradient id="ringGoldRight" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFF8D1" />
                <stop offset="50%" stopColor="#E5C158" />
                <stop offset="100%" stopColor="#9C6B0B" />
              </linearGradient>
              <linearGradient id="diamondFacet" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="45%" stopColor="#E0F7FA" />
                <stop offset="100%" stopColor="#80DEEA" />
              </linearGradient>
            </defs>

            {/* LEFT RING (GROOM) */}
            <ellipse 
              cx="22" 
              cy="27" 
              rx="12.5" 
              ry="12.5" 
              stroke="url(#ringGoldLeft)" 
              strokeWidth="3.8" 
              fill="none" 
            />
            <ellipse 
              cx="22" 
              cy="27" 
              rx="10.5" 
              ry="10.5" 
              stroke="#FFF8D1" 
              strokeWidth="0.8" 
              strokeOpacity="0.7" 
              fill="none" 
            />

            {/* RIGHT RING (BRIDE - with Diamond) */}
            <ellipse 
              cx="34" 
              cy="25" 
              rx="12.5" 
              ry="12.5" 
              stroke="url(#ringGoldRight)" 
              strokeWidth="3.8" 
              fill="none" 
            />
            <ellipse 
              cx="34" 
              cy="25" 
              rx="10.5" 
              ry="10.5" 
              stroke="#FFF8D1" 
              strokeWidth="0.8" 
              strokeOpacity="0.7" 
              fill="none" 
            />

            {/* SOLITAIRE DIAMOND ON BRIDE RING */}
            <g transform="translate(34, 10)">
              {/* Prongs */}
              <path d="M-4.5 3.5 L0 0 L4.5 3.5" stroke="#C5A059" strokeWidth="1.2" strokeLinecap="round" />
              {/* Brilliant cut diamond gem */}
              <polygon 
                points="0,-4.5 4.5,0 2.2,4.5 -2.2,4.5 -4.5,0" 
                fill="url(#diamondFacet)" 
                stroke="#B2EBF2" 
                strokeWidth="0.7" 
              />
              {/* Sparkle star */}
              <circle cx="0" cy="0" r="1.3" fill="#FFFFFF" />
            </g>

            {/* DIAMOND SPARKLE LIGHT RAYS */}
            <path d="M34 2.5 L34 0.5" stroke="#FFF" strokeWidth="1.3" strokeLinecap="round" />
            <path d="M28.5 5 L26.5 3.8" stroke="#FFF" strokeWidth="1.1" strokeLinecap="round" />
            <path d="M39.5 5 L41.5 3.8" stroke="#FFF" strokeWidth="1.1" strokeLinecap="round" />
          </svg>
        </div>

      </div>
    </div>
  );
}

/**
 * Royal Date & Time Plaque
 * Highlights the wedding engagement day and timing in a grand traditional scroll design.
 */
export function RoyalDatePlaque({ className = '' }: { className?: string }) {
  const { isDark } = useTheme();

  return (
    <div className={`relative w-full max-w-[340px] sm:max-w-[370px] mx-auto select-none ${className}`}>
      {/* OUTER GOLD FOIL SCROLL CONTAINER */}
      <div className={`relative rounded-2xl border p-3 sm:p-3.5 text-center overflow-hidden transition-all duration-500 ${
        isDark
          ? 'bg-gradient-to-b from-[#1C0D2C] via-[#241238] to-[#1C0D2C] border-[#D6A84F]/80 shadow-[0_4px_20px_rgba(0,0,0,0.5),0_0_0_1px_rgba(214,168,79,0.35)]'
          : 'bg-gradient-to-b from-[#FFFDF9] via-[#FFF8EC] to-[#FFF3E2] border-[#D6A84F]/70 shadow-[0_4px_16px_-4px_rgba(84,42,94,0.1),0_0_0_1px_rgba(214,168,79,0.25)]'
      }`}>
        
        {/* CORNER SCROLL MOTIFS */}
        <div className={`absolute top-1.5 left-2 text-[9px] ${isDark ? 'text-[#FFE58F]' : 'text-[#D6A84F]'}`}>✦</div>
        <div className={`absolute top-1.5 right-2 text-[9px] ${isDark ? 'text-[#FFE58F]' : 'text-[#D6A84F]'}`}>✦</div>
        <div className={`absolute bottom-1.5 left-2 text-[9px] ${isDark ? 'text-[#FFE58F]' : 'text-[#D6A84F]'}`}>✦</div>
        <div className={`absolute bottom-1.5 right-2 text-[9px] ${isDark ? 'text-[#FFE58F]' : 'text-[#D6A84F]'}`}>✦</div>

        {/* DATE HIGHLIGHT */}
        <div className="flex items-center justify-center gap-2 my-1">
          <Calendar className={`w-4 h-4 ${isDark ? 'text-[#FF8A7A]' : 'text-[#FF6F61]'}`} />
          <p className={`font-serif-luxury text-xl sm:text-2xl font-bold tracking-wider ${
            isDark ? 'text-[#FFFDF8]' : 'text-[#301438]'
          }`}>
            {EVENT_DATA.dayOfWeek}, {EVENT_DATA.dateFormatted}
          </p>
        </div>

        {/* TIMING PILL WITH GOLDEN SHADOW */}
        <div className={`inline-flex items-center justify-center gap-2 mt-1.5 px-4 py-1 rounded-full shadow-sm border transition-all ${
          isDark
            ? 'bg-gradient-to-r from-[#D6A84F] via-[#FFE58F] to-[#D6A84F] text-[#160B24] border-[#FFF2B2]/60'
            : 'bg-gradient-to-r from-[#542A5E] to-[#743385] text-white border-[#D6A84F]/40'
        }`}>
          <Clock className={`w-3.5 h-3.5 ${isDark ? 'text-[#160B24]' : 'text-[#FFD166]'}`} />
          <span className="font-sans-clean text-xs sm:text-sm font-bold tracking-wider">
            {EVENT_DATA.timeRange}
          </span>
        </div>

      </div>
    </div>
  );
}

// Backward compatibility alias
export const RoyalMuhurthamBox = RoyalDatePlaque;

/**
 * Realistic 3D Tactile Royal Golden-Ruby Wax Seal with Silk Ribbon Tails
 * Stamped at the bottom of the card for physical authenticity.
 */
export function RoyalWaxSeal({ 
  className = '',
  onClick,
}: { 
  className?: string;
  onClick?: () => void;
}) {
  const triggerCelebration = (e: React.MouseEvent) => {
    e.stopPropagation();
    onClick?.();

    confetti({
      particleCount: 35,
      spread: 60,
      origin: {
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      },
      colors: ['#D6A84F', '#A4161A', '#FF6F61', '#FFF2B2'],
      scalar: 1.15,
      disableForReducedMotion: true,
    });
  };

  return (
    <div 
      onClick={triggerCelebration}
      title="Royal Engagement Seal — Click to celebrate"
      className={`relative inline-flex flex-col items-center cursor-pointer group select-none ${className}`}
    >
      {/* SILK RIBBON TAILS EXTENDING BELOW */}
      <div className="absolute top-4 flex justify-center gap-2.5 pointer-events-none z-0">
        {/* Left Ribbon Tail with swallowtail notch */}
        <svg className="w-5 h-10 text-[#8B0000] drop-shadow-md -rotate-6 transform group-hover:-rotate-9 transition-transform" viewBox="0 0 20 40" fill="currentColor">
          <path d="M0 0 H20 V36 L10 28 L0 36 Z" />
          <path d="M2 0 H4 V33 L2 34 Z" fill="#D6A84F" fillOpacity="0.5" />
        </svg>
        {/* Right Ribbon Tail */}
        <svg className="w-5 h-10 text-[#8B0000] drop-shadow-md rotate-6 transform group-hover:rotate-9 transition-transform" viewBox="0 0 20 40" fill="currentColor">
          <path d="M0 0 H20 V36 L10 28 L0 36 Z" />
          <path d="M16 0 H18 V34 L16 33 Z" fill="#D6A84F" fillOpacity="0.5" />
        </svg>
      </div>

      {/* 3D SCULPTED WAX SEAL STAMP */}
      <div className="relative z-10 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-[#A4161A] via-[#800020] to-[#500010] p-1 shadow-[0_6px_16px_rgba(80,0,16,0.45),0_0_0_2px_#D6A84F,0_2px_4px_rgba(0,0,0,0.3)_inset] group-hover:scale-110 group-active:scale-95 transition-all duration-200 flex items-center justify-center">
        
        {/* Embossed Inner Beaded Rim */}
        <div className="w-full h-full rounded-full border border-[#D6A84F]/70 border-dashed flex flex-col items-center justify-center p-1 bg-gradient-to-br from-[#800020] to-[#400010] shadow-[0_1px_3px_rgba(0,0,0,0.5)_inset]">
          
          {/* Sacred Golden Lotus & Rings Emblem */}
          <div className="text-center">
            <span className="text-sm sm:text-base text-[#FFE58F] drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
              💍
            </span>
          </div>

          <span className="text-[7px] font-bold tracking-widest text-[#FFE58F] uppercase -mt-0.5">
            SEALED
          </span>

        </div>

        {/* Edge Melted Wax Irregularities */}
        <div className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#800020] opacity-80 pointer-events-none" />
        <div className="absolute -bottom-0.5 -left-0.5 w-2.5 h-2.5 rounded-full bg-[#500010] opacity-80 pointer-events-none" />
      </div>
    </div>
  );
}
