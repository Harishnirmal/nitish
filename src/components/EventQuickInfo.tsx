import { EVENT_DATA } from '../types';
import { Calendar, Clock, Sparkles } from 'lucide-react';
import { AttractiveLocationPin } from './AttractiveLocationPin';
import { useTheme } from '../context/ThemeContext';

interface EventQuickInfoProps {
  isHighlighted?: boolean;
  onToggleHighlight?: () => void;
}

export function EventQuickInfo({ isHighlighted = false, onToggleHighlight }: EventQuickInfoProps) {
  const { isDark } = useTheme();

  return (
    <section 
      id="event" 
      className="relative py-16 sm:py-20 px-4 sm:px-6 max-w-5xl mx-auto text-center"
      aria-label="Event Schedule and Quick Information"
    >
      {/* HIGHLIGHT EVENT STATUS PILL / TOGGLE BUTTON */}
      <div className="mb-4 flex items-center justify-center">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleHighlight?.();
          }}
          id="btn-toggle-event-highlight"
          className={`group inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase transition-all duration-300 shadow-sm cursor-pointer ${
            isHighlighted
              ? isDark
                ? 'bg-gradient-to-r from-[#D6A84F] via-[#FFE58F] to-[#D6A84F] text-[#160B24] shadow-[0_0_22px_rgba(214,168,79,0.7)] scale-105 ring-2 ring-[#FFE58F]/40 font-bold'
                : 'bg-gradient-to-r from-[#D6A84F] via-[#FFE58F] to-[#D6A84F] text-[#542A5E] shadow-[0_0_22px_rgba(214,168,79,0.7)] scale-105 ring-2 ring-[#542A5E]/20'
              : isDark
              ? 'bg-[#180C26]/95 text-[#FFE58F] border border-[#D6A84F]/60 hover:border-[#FFE58F] hover:bg-[#24133A] hover:shadow-md'
              : 'bg-[#FFFDF9]/95 text-[#542A5E] border border-[#D6A84F]/60 hover:border-[#D6A84F] hover:bg-[#FFF8ED] hover:shadow-md'
          }`}
          aria-label={isHighlighted ? 'Event schedule is highlighted, click to toggle off' : 'Click to highlight event'}
        >
          <Sparkles className={`w-3.5 h-3.5 transition-transform duration-300 ${
            isHighlighted 
              ? isDark ? 'text-[#160B24] animate-spin' : 'text-[#542A5E] animate-spin' 
              : 'text-[#D6A84F] group-hover:scale-125'
          }`} />
          <span>{isHighlighted ? '✨ EVENT HIGHLIGHTED' : 'CLICK TO HIGHLIGHT EVENT'}</span>
          {isHighlighted && (
            <span className={`w-2 h-2 rounded-full animate-ping ${isDark ? 'bg-[#160B24]' : 'bg-[#542A5E]'}`} />
          )}
        </button>
      </div>

      {/* SECTION HEADING */}
      <div className="flex items-center justify-center gap-3 mb-6">
        <span className="h-[1px] w-8 sm:w-16 bg-gradient-to-r from-transparent to-[#D6A84F]" />
        <h2 className={`text-xs sm:text-sm font-bold tracking-[0.3em] uppercase font-sans-clean ${
          isDark ? 'text-[#FFE58F]' : 'text-[#542A5E]'
        }`}>
          SAVE THE DATE
        </h2>
        <span className="h-[1px] w-8 sm:w-16 bg-gradient-to-l from-transparent to-[#D6A84F]" />
      </div>

      {/* WRAPPER WITH RADIANT GLOW WHEN HIGHLIGHTED */}
      <div 
        onClick={() => onToggleHighlight?.()}
        className={`relative rounded-3xl p-6 sm:p-8 transition-all duration-500 cursor-pointer ${
          isHighlighted
            ? isDark
              ? 'bg-gradient-to-b from-[#1E0D30]/95 via-[#291340]/90 to-[#1E0D30]/95 border-2 border-[#FFE58F] ring-4 ring-[#D6A84F]/40 shadow-[0_0_55px_12px_rgba(214,168,79,0.45)]'
              : 'bg-gradient-to-b from-[#FFFDF9]/95 via-[#FFF6E9]/90 to-[#FFFDF9]/95 border-2 border-[#D6A84F] ring-4 ring-[#D6A84F]/40 shadow-[0_0_50px_10px_rgba(214,168,79,0.35)]'
            : isDark
            ? 'bg-[#140A1F]/75 border border-[#D6A84F]/35 hover:border-[#D6A84F]/70 shadow-lg'
            : 'bg-[#FFFDF9]/60 border border-[#D6A84F]/25 hover:border-[#D6A84F]/40 shadow-xs'
        }`}
      >
        {/* CELEBRATORY CORNER STARBURSTS WHEN HIGHLIGHTED */}
        {isHighlighted && (
          <>
            <div className="absolute -top-3.5 -left-3.5 z-30 pointer-events-none animate-bounce">
              <Sparkles className="w-7 h-7 text-[#D6A84F] drop-shadow-[0_0_8px_#D6A84F]" />
            </div>
            <div className="absolute -top-3.5 -right-3.5 z-30 pointer-events-none animate-pulse">
              <Sparkles className="w-7 h-7 text-[#FF6F61] drop-shadow-[0_0_8px_#FF6F61]" />
            </div>
            <div className="absolute -bottom-3.5 -left-3.5 z-30 pointer-events-none animate-pulse">
              <Sparkles className="w-7 h-7 text-[#FFD166] drop-shadow-[0_0_8px_#FFD166]" />
            </div>
            <div className="absolute -bottom-3.5 -right-3.5 z-30 pointer-events-none animate-bounce">
              <Sparkles className="w-7 h-7 text-[#D6A84F] drop-shadow-[0_0_8px_#D6A84F]" />
            </div>
          </>
        )}

        {/* EDITORIAL CALENDAR NUMBER DISPLAY */}
        <div className="my-6 flex flex-col items-center justify-center">
          <span className={`font-serif-luxury text-7xl sm:text-8xl md:text-9xl font-bold leading-none tracking-tight transition-colors duration-300 ${
            isDark 
              ? isHighlighted
                ? 'text-[#FFFDF8] drop-shadow-[0_4px_16px_rgba(214,168,79,0.7)]'
                : 'text-[#FFFDF8] drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]'
              : isHighlighted 
                ? 'text-[#542A5E] drop-shadow-[0_4px_12px_rgba(214,168,79,0.4)]' 
                : 'text-[#29232A]'
          }`}>
            {EVENT_DATA.dateDay}
          </span>
          <span className={`font-serif-luxury text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[0.25em] uppercase mt-2 ${
            isDark ? 'text-[#FFE58F]' : 'text-[#542A5E]'
          }`}>
            {EVENT_DATA.dateMonth}
          </span>
          <span className="font-serif-luxury text-xl sm:text-2xl font-normal tracking-[0.2em] text-[#D6A84F] mt-1">
            {EVENT_DATA.dateYear}
          </span>
          <span className={`text-xs sm:text-sm font-bold tracking-[0.25em] uppercase mt-2 ${
            isDark ? 'text-[#FF8A7A]' : 'text-[#FF6F61]'
          }`}>
            {EVENT_DATA.dayOfWeek.toUpperCase()}
          </span>
          <div className={`mt-3 px-5 py-2 rounded-full border transition-all shadow-xs ${
            isHighlighted 
              ? isDark
                ? 'bg-gradient-to-r from-[#2F154A] via-[#3E1C62] to-[#2F154A] border-[#FFE58F] ring-2 ring-[#D6A84F]/40'
                : 'bg-gradient-to-r from-[#FFF4E0] via-[#FFFDF9] to-[#FFF4E0] border-[#D6A84F] ring-2 ring-[#D6A84F]/40' 
              : isDark
              ? 'bg-[#1C0D2C] border-[#D6A84F]/50'
              : 'bg-[#FFFDF9] border-[#D6A84F]/40'
          }`}>
            <span className={`font-sans-clean text-sm sm:text-base font-bold tracking-wider ${
              isDark ? 'text-[#FFFDF8]' : 'text-[#542A5E]'
            }`}>
              {EVENT_DATA.timeRange}
            </span>
          </div>
        </div>

        {/* THREE SIMPLE ICONS ROW */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-3xl mx-auto">
          
          {/* ICON 1: CALENDAR */}
          <div className={`flex flex-col items-center p-5 rounded-2xl transition-all ${
            isHighlighted
              ? isDark
                ? 'bg-[#200F33] border-2 border-[#FFE58F] shadow-md ring-2 ring-[#D6A84F]/40 scale-[1.02]'
                : 'bg-[#FFFDF9] border-2 border-[#D6A84F] shadow-md ring-2 ring-[#D6A84F]/30 scale-[1.02]'
              : isDark
              ? 'bg-[#170B25]/85 border border-[#D6A84F]/40 shadow-xs hover:border-[#D6A84F]/80'
              : 'bg-[#FFFDF9]/80 border border-[#D6A84F]/30 shadow-xs hover:border-[#D6A84F]/60'
          }`}>
            <div className={`w-12 h-12 rounded-full border flex items-center justify-center mb-3 ${
              isDark ? 'bg-[#28133E] border-[#D6A84F]/50 text-[#FFE58F]' : 'bg-[#FFF8ED] border-[#D6A84F]/40 text-[#542A5E]'
            }`}>
              <Calendar className={`w-5 h-5 ${isDark ? 'text-[#FF8A7A]' : 'text-[#FF6F61]'}`} />
            </div>
            <h3 className={`text-xs uppercase tracking-widest font-bold mb-1 ${
              isDark ? 'text-[#FFE58F]/85' : 'text-[#542A5E]/80'
            }`}>
              Date
            </h3>
            <p className={`font-serif-luxury text-lg font-bold ${
              isDark ? 'text-[#FFFDF8]' : 'text-[#29232A]'
            }`}>
              {EVENT_DATA.dateFormatted}
            </p>
            <p className={`text-xs font-medium mt-0.5 ${
              isDark ? 'text-[#D4C3E2]/75' : 'text-[#542A5E]/70'
            }`}>
              {EVENT_DATA.dayOfWeek}
            </p>
          </div>

          {/* ICON 2: TIME */}
          <div className={`flex flex-col items-center p-5 rounded-2xl transition-all ${
            isHighlighted
              ? isDark
                ? 'bg-[#200F33] border-2 border-[#FFE58F] shadow-md ring-2 ring-[#D6A84F]/40 scale-[1.02]'
                : 'bg-[#FFFDF9] border-2 border-[#D6A84F] shadow-md ring-2 ring-[#D6A84F]/30 scale-[1.02]'
              : isDark
              ? 'bg-[#170B25]/85 border border-[#D6A84F]/40 shadow-xs hover:border-[#D6A84F]/80'
              : 'bg-[#FFFDF9]/80 border border-[#D6A84F]/30 shadow-xs hover:border-[#D6A84F]/60'
          }`}>
            <div className={`w-12 h-12 rounded-full border flex items-center justify-center mb-3 ${
              isDark ? 'bg-[#28133E] border-[#D6A84F]/50 text-[#FFE58F]' : 'bg-[#FFF8ED] border-[#D6A84F]/40 text-[#542A5E]'
            }`}>
              <Clock className={`w-5 h-5 ${isDark ? 'text-[#D6A84F]' : 'text-[#A98BFF]'}`} />
            </div>
            <h3 className={`text-xs uppercase tracking-widest font-bold mb-1 ${
              isDark ? 'text-[#FFE58F]/85' : 'text-[#542A5E]/80'
            }`}>
              Ceremony Time
            </h3>
            <p className={`font-serif-luxury text-lg font-bold ${
              isDark ? 'text-[#FFFDF8]' : 'text-[#29232A]'
            }`}>
              {EVENT_DATA.timeRange}
            </p>
            <p className={`text-xs font-medium mt-0.5 ${
              isDark ? 'text-[#D4C3E2]/75' : 'text-[#542A5E]/70'
            }`}>
              Morning Ceremony Timings
            </p>
          </div>

          {/* ICON 3: LOCATION */}
          <a 
            href={EVENT_DATA.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className={`flex flex-col items-center p-5 rounded-2xl transition-all group cursor-pointer ${
              isHighlighted
                ? isDark
                  ? 'bg-[#200F33] border-2 border-[#FFE58F] shadow-md ring-2 ring-[#D6A84F]/40 scale-[1.02]'
                  : 'bg-[#FFFDF9] border-2 border-[#D6A84F] shadow-md ring-2 ring-[#D6A84F]/30 scale-[1.02]'
                : isDark
                ? 'bg-[#170B25]/85 border border-[#D6A84F]/40 shadow-xs hover:border-[#D6A84F]/80 hover:shadow-md'
                : 'bg-[#FFFDF9]/80 border border-[#D6A84F]/30 shadow-xs hover:border-[#D6A84F]/80 hover:shadow-md'
            }`}
          >
            <div className={`w-12 h-12 rounded-full border flex items-center justify-center mb-3 shadow-xs group-hover:scale-110 transition-transform ${
              isDark 
                ? 'bg-gradient-to-b from-[#25123A] to-[#1E0D30] border-[#D6A84F]/60' 
                : 'bg-gradient-to-b from-[#FFFDF9] to-[#FFF4E0] border-[#D6A84F]/50'
            }`}>
              <AttractiveLocationPin size="small" showRipple={false} interactive={false} />
            </div>
            <h3 className={`text-xs uppercase tracking-widest font-bold mb-1 ${
              isDark ? 'text-[#FFE58F]/85' : 'text-[#542A5E]/80'
            }`}>
              Location
            </h3>
            <p className={`font-serif-luxury text-lg font-bold transition-colors ${
              isDark ? 'text-[#FFFDF8] group-hover:text-[#FFE58F]' : 'text-[#29232A] group-hover:text-[#542A5E]'
            }`}>
              {EVENT_DATA.venueName}
            </p>
            <p className={`text-xs font-medium mt-0.5 ${
              isDark ? 'text-[#D4C3E2]/75' : 'text-[#542A5E]/70'
            }`}>
              {EVENT_DATA.venueTown}
            </p>
          </a>

        </div>
      </div>
    </section>
  );
}
