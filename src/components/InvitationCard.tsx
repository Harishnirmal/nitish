import React from 'react';
import { EVENT_DATA } from '../types';
import { MessageCircle, Maximize2, Sparkles } from 'lucide-react';
import { AttractiveLocationPin } from './AttractiveLocationPin';
import { useTheme } from '../context/ThemeContext';
import { 
  RoyalToranArch, 
  RoyalCornerOrnament, 
  IntertwinedRingsMedallion, 
  RoyalMuhurthamBox, 
  RoyalWaxSeal 
} from './LuxuryCardOrnaments';

interface InvitationCardProps {
  tiltX: number; // -1 to 1
  tiltY: number; // -1 to 1
  isHovered: boolean;
  isDragging: boolean;
  isHighlighted?: boolean;
  onToggleHighlight?: () => void;
  onExpand: () => void;
  handlers: React.HTMLAttributes<HTMLDivElement>;
}

export function InvitationCard({
  tiltX,
  tiltY,
  isHovered,
  isDragging,
  isHighlighted = false,
  onToggleHighlight,
  onExpand,
  handlers,
}: InvitationCardProps) {
  const { isDark } = useTheme();

  // Clamp maximum 3D rotation angles to maintain pristine legibility
  // Tilt toward cursor: when cursor is right (tiltX > 0), rotateY is positive or negative as desired
  const rotY = tiltX * 9; // -9deg to +9deg
  const rotX = -tiltY * 9; // -9deg to +9deg
  const shadowOffsetX = -tiltX * 18;
  const shadowOffsetY = 15 - tiltY * 18;

  // Sheen highlight position (0% to 100%)
  const sheenX = 50 + tiltX * 45;
  const sheenY = 50 + tiltY * 45;

  return (
    <div className="relative w-full max-w-[440px] sm:max-w-[480px] mx-auto px-3 sm:px-0">
      
      {/* HIGHLIGHT INVITATION STATUS PILL / TOGGLE BUTTON */}
      <div className="mb-3.5 flex items-center justify-center">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleHighlight?.();
          }}
          id="btn-toggle-invitation-highlight"
          className={`group inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase transition-all duration-300 shadow-sm cursor-pointer ${
            isHighlighted
              ? isDark
                ? 'bg-gradient-to-r from-[#D6A84F] via-[#FFE58F] to-[#D6A84F] text-[#160B24] shadow-[0_0_22px_rgba(214,168,79,0.7)] scale-105 ring-2 ring-[#FFE58F]/40 font-bold'
                : 'bg-gradient-to-r from-[#D6A84F] via-[#FFE58F] to-[#D6A84F] text-[#542A5E] shadow-[0_0_22px_rgba(214,168,79,0.7)] scale-105 ring-2 ring-[#542A5E]/20'
              : isDark
              ? 'bg-[#180C26]/95 text-[#FFE58F] border border-[#D6A84F]/60 hover:border-[#FFE58F] hover:bg-[#24133A] hover:shadow-md'
              : 'bg-[#FFFDF9]/95 text-[#542A5E] border border-[#D6A84F]/60 hover:border-[#D6A84F] hover:bg-[#FFF8ED] hover:shadow-md'
          }`}
          aria-label={isHighlighted ? 'Invitation is highlighted, click to toggle off' : 'Click to highlight invitation'}
        >
          <Sparkles className={`w-3.5 h-3.5 transition-transform duration-300 ${
            isHighlighted 
              ? isDark ? 'text-[#160B24] animate-spin' : 'text-[#542A5E] animate-spin' 
              : 'text-[#D6A84F] group-hover:scale-125'
          }`} />
          <span>{isHighlighted ? '✨ INVITATION HIGHLIGHTED' : 'CLICK TO HIGHLIGHT INVITATION'}</span>
          {isHighlighted && (
            <span className={`w-2 h-2 rounded-full animate-ping ${isDark ? 'bg-[#160B24]' : 'bg-[#542A5E]'}`} />
          )}
        </button>
      </div>

      {/* 3D PERSPECTIVE CONTAINER WRAPPER WITH AMBIENT HALO */}
      <div className="relative">
        
        {/* RADIANT AMBIENT BACKDROP GLOW WHEN HIGHLIGHTED */}
        <div
          className={`absolute -inset-4 sm:-inset-6 rounded-[2.5rem] transition-all duration-700 pointer-events-none ${
            isHighlighted
              ? isDark
                ? 'opacity-100 scale-105 bg-gradient-to-r from-[#D6A84F]/45 via-[#FF6F61]/35 to-[#D6A84F]/45 blur-2xl animate-pulse'
                : 'opacity-100 scale-105 bg-gradient-to-r from-[#D6A84F]/40 via-[#FF6F61]/30 to-[#D6A84F]/40 blur-2xl animate-pulse'
              : 'opacity-0 scale-95'
          }`}
        />

        {/* ROMANTIC AMBIENT FLOATING HEARTS & SPARKLES AROUND CARD */}
        <div className="absolute -top-5 -left-3 sm:-left-8 text-xl sm:text-2xl pointer-events-none select-none opacity-75 z-10" style={{ animation: 'gentleFloat 3.8s ease-in-out infinite' }}>
          💖
        </div>
        <div className="absolute -top-4 -right-3 sm:-right-8 text-lg sm:text-xl pointer-events-none select-none opacity-75 z-10" style={{ animation: 'gentleFloat 4.2s ease-in-out infinite 1s' }}>
          ✨
        </div>
        <div className="absolute top-1/2 -left-5 sm:-left-10 text-base sm:text-lg pointer-events-none select-none opacity-65 z-10 hidden sm:block" style={{ animation: 'gentleFloat 3.2s ease-in-out infinite 0.5s' }}>
          ❤️
        </div>
        <div className="absolute top-1/2 -right-5 sm:-right-10 text-base sm:text-lg pointer-events-none select-none opacity-65 z-10 hidden sm:block" style={{ animation: 'gentleFloat 3.6s ease-in-out infinite 1.5s' }}>
          💛
        </div>
        <div className="absolute -bottom-4 -left-2 sm:-left-6 text-lg sm:text-xl pointer-events-none select-none opacity-75 z-10" style={{ animation: 'gentleFloat 4s ease-in-out infinite 2s' }}>
          💍
        </div>
        <div className="absolute -bottom-4 -right-2 sm:-right-6 text-xl sm:text-2xl pointer-events-none select-none opacity-75 z-10" style={{ animation: 'gentleFloat 3.5s ease-in-out infinite 0.8s' }}>
          💖
        </div>

        {/* CELEBRATORY CORNER STARBURSTS WHEN HIGHLIGHTED */}
        {isHighlighted && (
          <>
            <div className="absolute -top-3.5 -left-3.5 z-40 pointer-events-none animate-bounce">
              <Sparkles className="w-8 h-8 text-[#D6A84F] drop-shadow-[0_0_10px_#D6A84F]" />
            </div>
            <div className="absolute -top-3.5 -right-3.5 z-40 pointer-events-none animate-pulse">
              <Sparkles className="w-8 h-8 text-[#FF6F61] drop-shadow-[0_0_10px_#FF6F61]" />
            </div>
            <div className="absolute -bottom-3.5 -left-3.5 z-40 pointer-events-none animate-pulse">
              <Sparkles className="w-8 h-8 text-[#FFD166] drop-shadow-[0_0_10px_#FFD166]" />
            </div>
            <div className="absolute -bottom-3.5 -right-3.5 z-40 pointer-events-none animate-bounce">
              <Sparkles className="w-8 h-8 text-[#D6A84F] drop-shadow-[0_0_10px_#D6A84F]" />
            </div>
          </>
        )}

        {/* 3D CARD SURFACE */}
        <div
          {...handlers}
          onClick={(e) => {
            // Click anywhere on card highlights / spotlights it!
            onToggleHighlight?.();
          }}
          className={`perspective-1000 transform-style-3d cursor-pointer select-none transition-transform duration-150 ease-out`}
          style={{
            transform: `perspective(1100px) rotateX(${rotX}deg) rotateY(${rotY}deg) ${
              isHovered || isDragging
                ? 'scale3d(1.03, 1.03, 1.03)'
                : isHighlighted
                ? 'scale3d(1.02, 1.02, 1.02)'
                : 'scale3d(1, 1, 1)'
            }`,
          }}
          id="hero-3d-card"
          role="region"
          aria-label="Interactive 3D Engagement Invitation Card - Click to highlight"
        >
          {/* PHYSICAL CARD SURFACE */}
          <div
            className={`relative rounded-2xl sm:rounded-3xl p-5 sm:p-8 overflow-hidden transition-all duration-500 ${
              isDark ? 'dark-luxury-card-texture' : 'luxury-card-texture'
            } ${
              isHighlighted
                ? isDark
                  ? 'border-2 border-[#FFE58F] ring-4 ring-[#D6A84F] ring-offset-4 ring-offset-[#0C0614]'
                  : 'border-2 border-[#D6A84F] ring-4 ring-[#D6A84F] ring-offset-4 ring-offset-[#FFF8ED]'
                : isDark
                ? 'border-2 border-[#D6A84F]/70 ring-0'
                : 'border-2 border-[#D6A84F]/60 ring-0'
            }`}
            style={{
              boxShadow: isHighlighted
                ? isDark
                  ? `0 0 55px 15px rgba(214, 168, 79, 0.8), 
                     0 0 26px 8px rgba(255, 111, 97, 0.5),
                     0 25px 50px -10px rgba(0, 0, 0, 0.85)`
                  : `0 0 50px 12px rgba(214, 168, 79, 0.7), 
                     0 0 24px 6px rgba(255, 111, 97, 0.4),
                     0 25px 50px -10px rgba(84, 42, 94, 0.35)`
                : isDark
                ? `${shadowOffsetX}px ${shadowOffsetY}px 45px -8px rgba(0, 0, 0, 0.75),
                   0 0 0 1px rgba(214, 168, 79, 0.5),
                   0 4px 20px rgba(214, 168, 79, 0.25)`
                : `${shadowOffsetX}px ${shadowOffsetY}px 40px -8px rgba(84, 42, 94, 0.18),
                   0 0 0 1px rgba(214, 168, 79, 0.45),
                   0 4px 16px rgba(214, 168, 79, 0.15)`,
            }}
          >
            {/* CONTINUOUS GOLDEN SHIMMER SWEEP WHEN HIGHLIGHTED */}
            {isHighlighted && (
              <div className="absolute inset-0 pointer-events-none z-35 overflow-hidden rounded-2xl sm:rounded-3xl">
                <div 
                  className="w-[200%] h-full bg-gradient-to-r from-transparent via-[#FFEAA7]/45 to-transparent -skew-x-20"
                  style={{
                    animation: 'cardGoldShimmer 2.8s infinite ease-in-out',
                  }}
                />
              </div>
            )}

            {/* DYNAMIC LIGHT SHEEN REFLECTION OVERLAY */}
            <div
              className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-30"
              style={{
                background: isDark
                  ? `radial-gradient(circle 380px at ${sheenX}% ${sheenY}%, rgba(255, 245, 200, 0.25) 0%, rgba(214, 168, 79, 0.12) 45%, transparent 75%)`
                  : `radial-gradient(circle 380px at ${sheenX}% ${sheenY}%, rgba(255, 255, 255, 0.65) 0%, rgba(255, 240, 200, 0.25) 45%, transparent 75%)`,
                mixBlendMode: isDark ? 'screen' : 'overlay',
                opacity: isHovered || isDragging || isHighlighted ? 0.95 : 0.65,
              }}
            />

            {/* INNER DOUBLE GOLD FOIL BORDERS */}
            <div className="absolute inset-2.5 sm:inset-3.5 rounded-xl sm:rounded-2xl border border-[#D6A84F]/50 pointer-events-none z-10" />
            <div className="absolute inset-[13px] sm:inset-[18px] rounded-lg sm:rounded-xl border border-[#D6A84F]/30 border-dashed pointer-events-none z-10" />

            {/* ORNATE ROYAL CORNER FLOURISHES (FOUR CORNERS) */}
            <RoyalCornerOrnament position="top-left" />
            <RoyalCornerOrnament position="top-right" />
            <RoyalCornerOrnament position="bottom-left" />
            <RoyalCornerOrnament position="bottom-right" />

            {/* CARD CONTENT */}
            <div className="relative z-20 text-center flex flex-col items-center">

              {/* AUSPICIOUS ROYAL TORAN ARCH WITH KALASAM & DIYAS */}
              <div className="w-full -mt-1 mb-1">
                <RoyalToranArch />
              </div>

              {/* AUSPICIOUS BLESSINGS TEXT */}
              <div className="flex items-center justify-center gap-2 mb-2 px-2">
                <span className="h-[1px] w-6 sm:w-10 bg-gradient-to-r from-transparent to-[#D6A84F]" />
                <p className={`text-[10px] sm:text-[11px] font-semibold tracking-[0.24em] uppercase font-sans-clean ${
                  isDark ? 'text-[#FFE58F]/95' : 'text-[#542A5E]/90'
                }`}>
                  {EVENT_DATA.blessingText}
                </p>
                <span className="h-[1px] w-6 sm:w-10 bg-gradient-to-l from-transparent to-[#D6A84F]" />
              </div>

              {/* GROOM NAME & DEGREE */}
              <div className="mt-1 mb-1 group flex flex-col items-center">
                <h1 className={`font-serif-luxury text-2xl sm:text-3xl md:text-[34px] font-bold tracking-wide leading-tight ${
                  isDark 
                    ? 'text-[#FFFDF8] drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]' 
                    : 'text-[#301438] drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)]'
                }`}>
                  {EVENT_DATA.groomName}
                </h1>
                <span className={`inline-block mt-0.5 px-3 py-0.5 rounded-full text-[11px] sm:text-xs font-bold tracking-widest font-sans-clean shadow-2xs border ${
                  isDark
                    ? 'text-[#FFE58F] bg-gradient-to-r from-[#220F35] via-[#2F154A] to-[#220F35] border-[#D6A84F]/70'
                    : 'text-[#542A5E] bg-gradient-to-r from-[#FFFDF9] via-[#FFF5E6] to-[#FFFDF9] border-[#D6A84F]/60'
                }`}>
                  {EVENT_DATA.groomDegree}
                </span>
              </div>

              {/* CENTERPIECE: INTERTWINED GOLDEN RINGS MEDALLION */}
              <div className="my-2 sm:my-2.5">
                <IntertwinedRingsMedallion interactive={true} />
              </div>

              {/* BRIDE NAME & DEGREE */}
              <div className="mb-1.5 group flex flex-col items-center">
                <h2 className={`font-serif-luxury text-2xl sm:text-3xl md:text-[34px] font-bold tracking-wide leading-tight ${
                  isDark 
                    ? 'text-[#FFFDF8] drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]' 
                    : 'text-[#301438] drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)]'
                }`}>
                  {EVENT_DATA.brideName}
                </h2>
                <span className={`inline-block mt-0.5 px-3 py-0.5 rounded-full text-[11px] sm:text-xs font-bold tracking-widest font-sans-clean shadow-2xs border ${
                  isDark
                    ? 'text-[#FFE58F] bg-gradient-to-r from-[#220F35] via-[#2F154A] to-[#220F35] border-[#D6A84F]/70'
                    : 'text-[#542A5E] bg-gradient-to-r from-[#FFFDF9] via-[#FFF5E6] to-[#FFFDF9] border-[#D6A84F]/60'
                }`}>
                  {EVENT_DATA.brideDegree}
                </span>
              </div>

              {/* ROMANTIC SUBTITLE */}
              <p className={`text-[11px] sm:text-xs font-serif-luxury italic font-medium tracking-[0.16em] mb-2 ${
                isDark ? 'text-[#E4D1F0]/90' : 'text-[#542A5E]/85'
              }`}>
                Two Souls, One Heart • Joined in Love & Blessing
              </p>

              {/* EVENT TITLE BADGE */}
              <div className="my-1 sm:my-1.5">
                <div className={`relative inline-flex items-center gap-2 px-4 py-1.5 rounded-full border shadow-2xs ${
                  isDark
                    ? 'bg-gradient-to-r from-[#381B54]/60 via-[#FF6F61]/25 to-[#381B54]/60 border-[#D6A84F]/80'
                    : 'bg-gradient-to-r from-[#542A5E]/12 via-[#FF6F61]/15 to-[#542A5E]/12 border-[#D6A84F]/60'
                }`}>
                  <Sparkles className="w-3.5 h-3.5 text-[#D6A84F]" />
                  <span className={`font-serif-luxury text-sm sm:text-base font-bold tracking-[0.22em] uppercase ${
                    isDark ? 'text-[#FFF2B2]' : 'text-[#542A5E]'
                  }`}>
                    {EVENT_DATA.eventTitle}
                  </span>
                  <Sparkles className="w-3.5 h-3.5 text-[#D6A84F]" />
                </div>
              </div>

              {/* REGAL MUHURTHAM & DATE SCROLL BOX */}
              <div className="w-full my-2">
                <RoyalMuhurthamBox />
              </div>

              {/* VENUE DETAILS CARD */}
              <div className="mt-1 pt-1 text-center flex flex-col items-center">
                <div className={`inline-flex items-center gap-1.5 mb-1 px-3 py-0.5 rounded-full border shadow-2xs ${
                  isDark
                    ? 'bg-gradient-to-r from-[#220F35] via-[#2F154A] to-[#220F35] border-[#D6A84F]/60'
                    : 'bg-gradient-to-r from-[#FFFDF9] via-[#FFF5E6] to-[#FFFDF9] border-[#D6A84F]/50'
                }`}>
                  <AttractiveLocationPin size="icon" showRipple={false} interactive={false} />
                  <span className={`text-[10px] font-bold tracking-[0.22em] uppercase ${
                    isDark ? 'text-[#FFE58F]' : 'text-[#542A5E]'
                  }`}>
                    VENUE
                  </span>
                </div>
                <p className={`font-serif-luxury text-base sm:text-lg font-bold uppercase tracking-wider ${
                  isDark ? 'text-[#FFFDF8]' : 'text-[#301438]'
                }`}>
                  {EVENT_DATA.venueName}
                </p>
                <p className={`text-xs sm:text-sm font-semibold tracking-widest uppercase mt-0.5 ${
                  isDark ? 'text-[#E4D1F0]/90' : 'text-[#542A5E]/85'
                }`}>
                  {EVENT_DATA.venueTown}
                </p>
              </div>

              {/* ROYAL WAX SEAL WITH CRIMSON RIBBONS */}
              <div className="mt-3 mb-2 flex flex-col items-center">
                <RoyalWaxSeal onClick={() => onToggleHighlight?.()} />
              </div>

              {/* CARD INTERACTION HINT / EXPAND BUTTON */}
              <div className="mt-2 pt-1 flex items-center justify-center">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onExpand();
                  }}
                  className={`group inline-flex items-center gap-1.5 px-3.5 py-1 text-[11px] sm:text-xs font-semibold tracking-wider rounded-full shadow-2xs hover:shadow-xs transition-all cursor-pointer border ${
                    isDark
                      ? 'text-[#FFE58F] bg-[#1F0E33]/90 hover:bg-[#2A1444] border-[#D6A84F]/70'
                      : 'text-[#542A5E] bg-[#FFF8ED]/90 hover:bg-[#FFF8ED] border-[#D6A84F]/60'
                  }`}
                  id="btn-view-card-direct"
                  aria-label="Expand invitation card to fullscreen"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-[#D6A84F] group-hover:scale-110 transition-transform" />
                  <span>VIEW FULL INVITATION</span>
                </button>
              </div>

            </div>

            {/* Card side thickness simulation (depth border) */}
            <div className="absolute -bottom-[2px] inset-x-3 h-[3px] bg-[#C4953B] rounded-b-xl opacity-60 pointer-events-none" />
          </div>
      </div>
    </div>

      {/* TACTILE INTERACTION SUB-LABEL FOR MOBILE & DESKTOP */}
      <div className="mt-3 text-center">
        <p className={`text-[11px] font-medium tracking-wide flex items-center justify-center gap-1.5 ${
          isDark ? 'text-[#D4C3E2]/80' : 'text-[#542A5E]/75'
        }`}>
          <span className="w-1.5 h-1.5 rounded-full bg-[#D6A84F] animate-pulse" />
          <span>Click card to {isHighlighted ? 'unhighlight' : 'highlight'} ✨ • Move or tilt in 3D</span>
        </p>
      </div>

      {/* CSS ANIMATION FOR HIGHLIGHT SHIMMER */}
      <style>{`
        @keyframes cardGoldShimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>

      {/* =========================================================
          MAIN CTAs: GET DIRECTIONS & INVITE VIA WHATSAPP
          ========================================================= */}
      <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row items-stretch justify-center gap-3 sm:gap-4">
        
        {/* GET DIRECTIONS BUTTON */}
        <a
          href={EVENT_DATA.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          id="btn-get-directions-hero"
          className={`flex-1 min-h-[48px] px-6 py-3 rounded-xl font-semibold text-sm sm:text-base tracking-wider uppercase border shadow-sm hover:shadow-md active:translate-y-[2px] active:shadow-xs transition-all flex items-center justify-center gap-2.5 group cursor-pointer ${
            isDark
              ? 'bg-gradient-to-b from-[#1F0E33] to-[#2B1445] text-[#FFE58F] border-[#D6A84F]/80 hover:border-[#FFE58F] hover:shadow-[0_0_15px_rgba(214,168,79,0.3)]'
              : 'bg-gradient-to-b from-[#FFFDF9] to-[#FFF4E0] text-[#542A5E] border-[#D6A84F]'
          }`}
        >
          <AttractiveLocationPin size="icon" showRipple={false} interactive={false} className="group-hover:scale-115 group-hover:-translate-y-0.5 transition-transform" />
          <span>GET DIRECTIONS</span>
        </a>

        {/* INVITE VIA WHATSAPP BUTTON */}
        <a
          href={`https://api.whatsapp.com/send?text=${encodeURIComponent(EVENT_DATA.whatsappMessage)}`}
          target="_blank"
          rel="noopener noreferrer"
          id="btn-invite-whatsapp-hero"
          className="flex-1 min-h-[48px] px-6 py-3 rounded-xl bg-gradient-to-r from-[#25D366] via-[#1EBE5D] to-[#128C7E] text-white font-semibold text-sm sm:text-base tracking-wider uppercase shadow-sm hover:shadow-md active:translate-y-[2px] active:shadow-xs transition-all flex items-center justify-center gap-2.5 group cursor-pointer"
        >
          <MessageCircle className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
          <span>INVITE VIA WHATSAPP</span>
        </a>

      </div>

    </div>
  );
}

