import { EVENT_DATA } from '../types';
import { Navigation, ExternalLink, Sparkles } from 'lucide-react';
import { AttractiveLocationPin } from './AttractiveLocationPin';
import { useTheme } from '../context/ThemeContext';

interface VenueSectionProps {
  isHighlighted?: boolean;
  onToggleHighlight?: () => void;
}

export function VenueSection({ isHighlighted = false, onToggleHighlight }: VenueSectionProps) {
  const { isDark } = useTheme();

  return (
    <section 
      id="venue" 
      className="py-16 sm:py-24 px-4 sm:px-6 max-w-4xl mx-auto text-center relative"
      aria-label="Celebration Venue and Map Directions"
    >
      {/* HIGHLIGHT VENUE STATUS PILL / TOGGLE BUTTON */}
      <div className="mb-4 flex items-center justify-center">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleHighlight?.();
          }}
          id="btn-toggle-venue-highlight"
          className={`group inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase transition-all duration-300 shadow-sm cursor-pointer ${
            isHighlighted
              ? isDark
                ? 'bg-gradient-to-r from-[#D6A84F] via-[#FFE58F] to-[#D6A84F] text-[#160B24] shadow-[0_0_22px_rgba(214,168,79,0.7)] scale-105 ring-2 ring-[#FFE58F]/40 font-bold'
                : 'bg-gradient-to-r from-[#D6A84F] via-[#FFE58F] to-[#D6A84F] text-[#542A5E] shadow-[0_0_22px_rgba(214,168,79,0.7)] scale-105 ring-2 ring-[#542A5E]/20'
              : isDark
              ? 'bg-[#180C26]/95 text-[#FFE58F] border border-[#D6A84F]/60 hover:border-[#FFE58F] hover:bg-[#24133A] hover:shadow-md'
              : 'bg-[#FFFDF9]/95 text-[#542A5E] border border-[#D6A84F]/60 hover:border-[#D6A84F] hover:bg-[#FFF8ED] hover:shadow-md'
          }`}
          aria-label={isHighlighted ? 'Venue is highlighted, click to toggle off' : 'Click to highlight venue'}
        >
          <Sparkles className={`w-3.5 h-3.5 transition-transform duration-300 ${
            isHighlighted 
              ? isDark ? 'text-[#160B24] animate-spin' : 'text-[#542A5E] animate-spin' 
              : 'text-[#D6A84F] group-hover:scale-125'
          }`} />
          <span>{isHighlighted ? '✨ CELEBRATION VENUE HIGHLIGHTED' : 'CLICK TO HIGHLIGHT VENUE'}</span>
          {isHighlighted && (
            <span className={`w-2 h-2 rounded-full animate-ping ${isDark ? 'bg-[#160B24]' : 'bg-[#542A5E]'}`} />
          )}
        </button>
      </div>

      {/* SECTION HEADING */}
      <div className="flex items-center justify-center gap-3 mb-6">
        <span className="h-[1px] w-8 sm:w-16 bg-gradient-to-r from-transparent to-[#D6A84F]" />
        <h2 className={`text-xs sm:text-sm font-bold tracking-[0.3em] uppercase ${
          isDark ? 'text-[#FFE58F]' : 'text-[#542A5E]'
        }`}>
          CELEBRATION VENUE
        </h2>
        <span className="h-[1px] w-8 sm:w-16 bg-gradient-to-l from-transparent to-[#D6A84F]" />
      </div>

      {/* 3D SCULPTED ATTRACTIVE LOCATION PIN & RADAR BEACON */}
      <div className="my-8 relative flex flex-col items-center justify-center">
        <AttractiveLocationPin size="hero" interactive={true} showRipple={true} />
        {isHighlighted && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-48 h-48 rounded-full bg-[#D6A84F]/20 blur-xl animate-pulse" />
          </div>
        )}
      </div>

      {/* VENUE CARD WRAPPER WITH AMBIENT BACKDROP GLOW */}
      <div className="relative max-w-xl mx-auto">
        
        {/* RADIANT AMBIENT BACKDROP GLOW WHEN HIGHLIGHTED */}
        <div
          className={`absolute -inset-4 sm:-inset-6 rounded-[2.5rem] transition-all duration-700 pointer-events-none ${
            isHighlighted
              ? isDark
                ? 'opacity-100 scale-105 bg-gradient-to-r from-[#D6A84F]/40 via-[#FF6F61]/30 to-[#D6A84F]/40 blur-2xl animate-pulse'
                : 'opacity-100 scale-105 bg-gradient-to-r from-[#D6A84F]/35 via-[#FF6F61]/25 to-[#D6A84F]/35 blur-2xl animate-pulse'
              : 'opacity-0 scale-95'
          }`}
        />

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

        {/* VENUE CARD */}
        <div 
          onClick={() => onToggleHighlight?.()}
          className={`rounded-2xl sm:rounded-3xl p-5 sm:p-10 relative overflow-hidden transition-all duration-500 cursor-pointer ${
            isDark ? 'dark-paper-texture' : 'paper-texture'
          } ${
            isHighlighted
              ? isDark
                ? 'border-2 border-[#FFE58F] ring-4 ring-[#D6A84F] ring-offset-4 ring-offset-[#0C0614] scale-[1.02]'
                : 'border-2 border-[#D6A84F] ring-4 ring-[#D6A84F] ring-offset-4 ring-offset-[#FFF8ED] scale-[1.02]'
              : isDark
              ? 'border border-[#D6A84F]/50 ring-0 hover:border-[#FFE58F]'
              : 'border border-[#D6A84F]/50 ring-0 hover:border-[#D6A84F]/80'
          }`}
          style={{
            boxShadow: isHighlighted
              ? isDark
                ? `0 0 55px 12px rgba(214, 168, 79, 0.7), 0 25px 50px -10px rgba(0, 0, 0, 0.9)`
                : `0 0 45px 10px rgba(214, 168, 79, 0.65), 0 25px 50px -10px rgba(84, 42, 94, 0.3)`
              : isDark
              ? '0 20px 45px -15px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(214, 168, 79, 0.4)'
              : '0 20px 45px -15px rgba(84, 42, 94, 0.12), 0 0 0 1px rgba(214, 168, 79, 0.3)',
          }}
        >
          {/* CONTINUOUS GOLDEN SHIMMER SWEEP WHEN HIGHLIGHTED */}
          {isHighlighted && (
            <div className="absolute inset-0 pointer-events-none z-35 overflow-hidden rounded-2xl sm:rounded-3xl">
              <div 
                className="w-[200%] h-full bg-gradient-to-r from-transparent via-[#FFEAA7]/40 to-transparent -skew-x-20"
                style={{
                  animation: 'cardGoldShimmer 2.8s infinite ease-in-out',
                }}
              />
            </div>
          )}

          {/* Inner subtle gold border */}
          <div className="absolute inset-2.5 sm:inset-3 rounded-xl sm:rounded-2xl border border-[#D6A84F]/30 pointer-events-none" />

          {/* VENUE NAME */}
          <h3 className={`font-serif-luxury text-xl sm:text-3xl md:text-4xl font-bold uppercase tracking-wide leading-tight transition-colors ${
            isDark 
              ? 'text-[#FFFDF8] drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]' 
              : isHighlighted 
              ? 'text-[#542A5E]' 
              : 'text-[#29232A]'
          }`}>
            {EVENT_DATA.venueName}
          </h3>

          {/* TOWN */}
          <p className={`font-sans-clean text-sm sm:text-base md:text-lg font-bold tracking-[0.2em] uppercase mt-1.5 ${
            isDark ? 'text-[#FF8A7A]' : 'text-[#FF6F61]'
          }`}>
            {EVENT_DATA.venueTown}
          </p>

          {/* DIVIDER */}
          <div className="w-20 sm:w-24 h-[1px] bg-gradient-to-r from-transparent via-[#D6A84F] to-transparent mx-auto my-4 sm:my-6" />

          {/* TIMING SUMMARY */}
          <p className={`text-xs sm:text-sm font-medium tracking-wide ${
            isDark ? 'text-[#D4C3E2]/85' : 'text-[#542A5E]/85'
          }`}>
            Sunday, 13 September 2026 • 10:45 AM – 11:45 AM
          </p>

          {/* GET DIRECTIONS ACTION BUTTON */}
          <div className="mt-6 sm:mt-8 flex items-center justify-center">
            <a
              href={EVENT_DATA.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              id="btn-get-directions-venue"
              className={`inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl font-semibold text-xs sm:text-base tracking-wider uppercase shadow-md hover:shadow-lg active:scale-98 transition-all group cursor-pointer relative z-40 ${
                isDark
                  ? 'bg-gradient-to-r from-[#D6A84F] via-[#FFE58F] to-[#D6A84F] text-[#160B24] font-bold shadow-[0_0_20px_rgba(214,168,79,0.5)] hover:shadow-[0_0_28px_rgba(214,168,79,0.7)]'
                  : 'bg-gradient-to-r from-[#542A5E] to-[#743385] text-white'
              }`}
            >
              <Navigation className={`w-4 h-4 group-hover:rotate-45 transition-transform ${
                isDark ? 'text-[#160B24]' : 'text-[#FFD166]'
              }`} />
              <span>GET DIRECTIONS</span>
              <ExternalLink className={`w-3.5 h-3.5 ml-0.5 ${isDark ? 'text-[#160B24]/70' : 'text-white/70'}`} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
