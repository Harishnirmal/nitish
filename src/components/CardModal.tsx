import React, { useEffect, useRef, useState, useCallback } from 'react';
import { EVENT_DATA } from '../types';
import { X, MessageCircle, Sparkles, Download } from 'lucide-react';
import { AttractiveLocationPin } from './AttractiveLocationPin';
import { useTheme } from '../context/ThemeContext';
import { 
  RoyalToranArch, 
  RoyalCornerOrnament, 
  IntertwinedRingsMedallion, 
  RoyalMuhurthamBox, 
  RoyalWaxSeal 
} from './LuxuryCardOrnaments';

interface CardModalProps {
  isOpen: boolean;
  onClose: () => void;
  isHighlighted?: boolean;
  onToggleHighlight?: () => void;
}

export function CardModal({ isOpen, onClose, isHighlighted = false, onToggleHighlight }: CardModalProps) {
  const { isDark } = useTheme();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const touchStartY = useRef<number | null>(null);
  const [swipeOffset, setSwipeOffset] = useState(0);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Mouse tilt on the expanded card
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ x: nx, y: ny });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  // Mobile swipe down to close
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartY.current === null) return;
    const diff = e.touches[0].clientY - touchStartY.current;
    if (diff > 0) {
      setSwipeOffset(diff);
    }
  };

  const handleTouchEnd = () => {
    if (swipeOffset > 90) {
      onClose();
    }
    setSwipeOffset(0);
    touchStartY.current = null;
  };

  // Generate .ics calendar download
  const handleDownloadIcs = useCallback(() => {
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Nitish & Swathy Engagement//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      'UID:nitish-swathy-engagement-20260913@wedding.invitation',
      'DTSTAMP:20260827T000000Z',
      'DTSTART:20260913T051500Z', // 10:45 AM IST is 05:15 UTC
      'DTEND:20260913T061500Z',   // 11:45 AM IST is 06:15 UTC
      'SUMMARY:Nitish Balaji & Swathy - Engagement Ceremony',
      'DESCRIPTION:Engagement Ceremony of Nitish Balaji (MBA) & Swathy (B.A.) on Sunday, 13 September 2026.',
      `LOCATION:${EVENT_DATA.venueName}, ${EVENT_DATA.venueTown}`,
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', 'Nitish-Swathy-Engagement.ics');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, []);

  if (!isOpen) return null;

  const rotY = tilt.x * 7;
  const rotX = -tilt.y * 7;
  const sheenX = 50 + tilt.x * 45;
  const sheenY = 50 + tilt.y * 45;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-invitation-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md transition-opacity duration-300 animate-in fade-in"
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* MODAL WRAPPER */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg mx-auto flex flex-col items-center transition-transform duration-150"
        style={{
          transform: `translateY(${swipeOffset}px)`,
        }}
      >
        {/* MOBILE SWIPE HANDLE */}
        <div className="sm:hidden mb-2.5 flex flex-col items-center">
          <div className="w-12 h-1.5 rounded-full bg-white/40 mb-1" />
          <span className="text-[10px] uppercase tracking-widest text-white/70">Swipe down to close</span>
        </div>

        {/* TOP BAR / CLOSE & HIGHLIGHT BUTTON */}
        <div className="w-full flex items-center justify-between mb-3 px-1 text-white">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleHighlight?.();
            }}
            className={`text-xs font-semibold tracking-widest uppercase flex items-center gap-1.5 px-3 py-1 rounded-full transition-all cursor-pointer ${
              isHighlighted
                ? 'bg-[#D6A84F] text-[#542A5E] font-bold shadow-[0_0_15px_rgba(214,168,79,0.7)]'
                : 'text-[#FFD166] hover:bg-white/10'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isHighlighted ? 'Highlighted' : 'Click to Highlight'}</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            id="btn-close-card-modal"
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close invitation modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 3D PERSPECTIVE PHYSICAL CARD */}
        <div
          onClick={() => onToggleHighlight?.()}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className={`w-full rounded-2xl sm:rounded-3xl p-6 sm:p-9 relative overflow-hidden transition-all duration-300 ease-out shadow-2xl cursor-pointer ${
            isDark ? 'dark-luxury-card-texture' : 'luxury-card-texture'
          } ${
            isHighlighted
              ? isDark
                ? 'border-2 border-[#FFE58F] ring-4 ring-[#D6A84F] ring-offset-4 ring-offset-[#0C0614]'
                : 'border-2 border-[#D6A84F] ring-4 ring-[#D6A84F] ring-offset-4 ring-offset-[#1a121f]'
              : 'border-2 border-[#D6A84F]/80'
          }`}
          style={{
            transform: `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg)`,
            boxShadow: isHighlighted
              ? isDark
                ? `0 0 65px 16px rgba(214, 168, 79, 0.85), 0 25px 60px -15px rgba(0, 0, 0, 0.95)`
                : `0 0 60px 14px rgba(214, 168, 79, 0.75), 0 25px 60px -15px rgba(0, 0, 0, 0.8)`
              : isDark
              ? `0 25px 60px -15px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(214, 168, 79, 0.5)`
              : `0 25px 60px -15px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(214, 168, 79, 0.5)`,
          }}
        >
          {/* DYNAMIC FOIL REFLECTION */}
          <div
            className="absolute inset-0 pointer-events-none z-30"
            style={{
              background: isDark
                ? `radial-gradient(circle 420px at ${sheenX}% ${sheenY}%, rgba(255, 245, 200, 0.25) 0%, rgba(214, 168, 79, 0.15) 50%, transparent 80%)`
                : `radial-gradient(circle 420px at ${sheenX}% ${sheenY}%, rgba(255, 255, 255, 0.65) 0%, rgba(214, 168, 79, 0.25) 50%, transparent 80%)`,
              mixBlendMode: isDark ? 'screen' : 'overlay',
            }}
          />

          {/* INNER DOUBLE GOLD BORDER */}
          <div className="absolute inset-2.5 sm:inset-3.5 rounded-xl sm:rounded-2xl border border-[#D6A84F]/50 pointer-events-none z-10" />
          <div className="absolute inset-[13px] sm:inset-[18px] rounded-lg sm:rounded-xl border border-[#D6A84F]/30 border-dashed pointer-events-none z-10" />

          {/* ORNATE ROYAL CORNER FLOURISHES (FOUR CORNERS) */}
          <RoyalCornerOrnament position="top-left" />
          <RoyalCornerOrnament position="top-right" />
          <RoyalCornerOrnament position="bottom-left" />
          <RoyalCornerOrnament position="bottom-right" />

          {/* CARD TEXT CONTENT */}
          <div className="relative z-20 text-center flex flex-col items-center">
            
            {/* AUSPICIOUS ROYAL TORAN ARCH WITH KALASAM & DIYAS */}
            <div className="w-full -mt-1 mb-1">
              <RoyalToranArch />
            </div>

            {/* BLESSINGS */}
            <div className="flex items-center justify-center gap-2 mb-2 px-2">
              <span className="h-[1px] w-6 sm:w-10 bg-gradient-to-r from-transparent to-[#D6A84F]" />
              <p className={`text-[10px] sm:text-xs font-semibold tracking-[0.24em] uppercase font-sans-clean ${
                isDark ? 'text-[#FFE58F]/95' : 'text-[#542A5E]/90'
              }`}>
                {EVENT_DATA.blessingText}
              </p>
              <span className="h-[1px] w-6 sm:w-10 bg-gradient-to-l from-transparent to-[#D6A84F]" />
            </div>

            {/* GROOM */}
            <h2 
              id="modal-invitation-title"
              className={`font-serif-luxury text-2xl sm:text-4xl font-bold tracking-wide leading-tight mt-1 ${
                isDark 
                  ? 'text-[#FFFDF8] drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]' 
                  : 'text-[#301438] drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)]'
              }`}
            >
              {EVENT_DATA.groomName}
            </h2>
            <span className={`inline-block mt-0.5 px-3 py-0.5 rounded-full text-xs font-bold tracking-widest font-sans-clean shadow-2xs border ${
              isDark
                ? 'text-[#FFE58F] bg-gradient-to-r from-[#220F35] via-[#2F154A] to-[#220F35] border-[#D6A84F]/70'
                : 'text-[#542A5E] bg-gradient-to-r from-[#FFFDF9] via-[#FFF5E6] to-[#FFFDF9] border-[#D6A84F]/60'
            }`}>
              {EVENT_DATA.groomDegree}
            </span>

            {/* CENTERPIECE: INTERTWINED GOLDEN RINGS MEDALLION */}
            <div className="my-2.5 sm:my-3">
              <IntertwinedRingsMedallion interactive={true} />
            </div>

            {/* BRIDE */}
            <h2 className={`font-serif-luxury text-2xl sm:text-4xl font-bold tracking-wide leading-tight ${
              isDark 
                ? 'text-[#FFFDF8] drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]' 
                : 'text-[#301438] drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)]'
            }`}>
              {EVENT_DATA.brideName}
            </h2>
            <span className={`inline-block mt-0.5 px-3 py-0.5 rounded-full text-xs font-bold tracking-widest font-sans-clean shadow-2xs border ${
              isDark
                ? 'text-[#FFE58F] bg-gradient-to-r from-[#220F35] via-[#2F154A] to-[#220F35] border-[#D6A84F]/70'
                : 'text-[#542A5E] bg-gradient-to-r from-[#FFFDF9] via-[#FFF5E6] to-[#FFFDF9] border-[#D6A84F]/60'
            }`}>
              {EVENT_DATA.brideDegree}
            </span>

            {/* ROMANTIC SUBTITLE */}
            <p className={`text-xs sm:text-sm font-serif-luxury italic font-medium tracking-[0.16em] my-2 ${
              isDark ? 'text-[#E4D1F0]/90' : 'text-[#542A5E]/85'
            }`}>
              Two Souls, One Heart • Joined in Love & Blessing
            </p>

            {/* CEREMONY PILL */}
            <div className={`my-1.5 sm:my-2 px-4 py-1.5 rounded-full border shadow-2xs ${
              isDark
                ? 'bg-gradient-to-r from-[#381B54]/60 via-[#FF6F61]/25 to-[#381B54]/60 border-[#D6A84F]/80'
                : 'bg-gradient-to-r from-[#542A5E]/12 via-[#FF6F61]/15 to-[#542A5E]/12 border-[#D6A84F]/60'
            }`}>
              <span className={`font-serif-luxury text-sm sm:text-base font-bold tracking-[0.22em] uppercase ${
                isDark ? 'text-[#FFF2B2]' : 'text-[#542A5E]'
              }`}>
                {EVENT_DATA.eventTitle}
              </span>
            </div>

            {/* REGAL MUHURTHAM & DATE SCROLL BOX */}
            <div className="w-full my-2.5">
              <RoyalMuhurthamBox />
            </div>

            {/* VENUE */}
            <div className="mt-2 pt-1 text-center flex flex-col items-center">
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
              <p className={`font-serif-luxury text-lg sm:text-xl font-bold uppercase tracking-wide ${
                isDark ? 'text-[#FFFDF8]' : 'text-[#301438]'
              }`}>
                {EVENT_DATA.venueName}
              </p>
              <p className={`text-xs sm:text-sm font-semibold tracking-widest uppercase mt-0.5 ${
                isDark ? 'text-[#E4D1F0]/90' : 'text-[#542A5E]/90'
              }`}>
                {EVENT_DATA.venueTown}
              </p>
            </div>

            {/* ROYAL WAX SEAL */}
            <div className="mt-3 mb-1 flex flex-col items-center">
              <RoyalWaxSeal onClick={() => onToggleHighlight?.()} />
            </div>

          </div>
        </div>

        {/* MODAL BOTTOM UTILITY ACTIONS */}
        <div className="mt-4 w-full flex items-center justify-center gap-2 sm:gap-3 flex-wrap">
          <a
            href={EVENT_DATA.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="modal-btn-directions"
            className={`px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm flex items-center gap-2 shadow-md transition-colors group ${
              isDark
                ? 'bg-[#1F0E33] text-[#FFE58F] border border-[#D6A84F]/70 hover:bg-[#2A1444]'
                : 'bg-white text-[#542A5E] hover:bg-[#FFF8ED]'
            }`}
          >
            <AttractiveLocationPin size="icon" showRipple={false} interactive={false} className="group-hover:scale-110 transition-transform" />
            <span>Maps</span>
          </a>

          <a
            href={`https://api.whatsapp.com/send?text=${encodeURIComponent(EVENT_DATA.whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            id="modal-btn-whatsapp"
            className="px-4 py-2.5 rounded-xl bg-[#25D366] text-white font-semibold text-xs sm:text-sm flex items-center gap-1.5 shadow-md hover:bg-[#20bd5a] transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={handleDownloadIcs}
            id="modal-btn-add-calendar"
            className={`px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm flex items-center gap-1.5 shadow-md transition-colors cursor-pointer ${
              isDark
                ? 'bg-gradient-to-r from-[#D6A84F] to-[#FFE58F] text-[#160B24] font-bold hover:brightness-110'
                : 'bg-[#542A5E] text-white hover:bg-[#43204b]'
            }`}
          >
            <Download className={`w-3.5 h-3.5 ${isDark ? 'text-[#160B24]' : 'text-[#FFD166]'}`} />
            <span>Add to Calendar</span>
          </button>
        </div>

      </div>
    </div>
  );
}
