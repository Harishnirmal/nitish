import React from 'react';
import { EVENT_DATA } from '../types';
import { ExternalLink, Navigation, Sparkles } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface AttractiveLocationPinProps {
  size?: 'hero' | 'medium' | 'small' | 'icon';
  className?: string;
  showRipple?: boolean;
  interactive?: boolean;
}

export function AttractiveLocationPin({
  size = 'hero',
  className = '',
  showRipple = true,
  interactive = true,
}: AttractiveLocationPinProps) {
  const { isDark } = useTheme();
  if (size === 'icon' || size === 'small') {
    const w = size === 'icon' ? 24 : 36;
    const h = size === 'icon' ? 30 : 45;
    return (
      <div className={`relative inline-flex items-center justify-center select-none ${className}`}>
        <svg
          width={w}
          height={h}
          viewBox="0 0 100 126"
          fill="none"
          className="drop-shadow-xs"
        >
          <defs>
            <linearGradient id="mini-gold-rim" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF2B2" />
              <stop offset="30%" stopColor="#F5BA42" />
              <stop offset="65%" stopColor="#C98B1B" />
              <stop offset="100%" stopColor="#FFE082" />
            </linearGradient>
            <linearGradient id="mini-ruby-core" x1="20%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#FF7A6B" />
              <stop offset="45%" stopColor="#E04343" />
              <stop offset="85%" stopColor="#821C4A" />
              <stop offset="100%" stopColor="#542A5E" />
            </linearGradient>
          </defs>

          {/* PIN BODY */}
          <path
            d="M50 6 C28 6 11 23 11 45 C11 68 40 102 48.6 117.2 C49.2 118.2 50.8 118.2 51.4 117.2 C60 102 89 68 89 45 C89 23 72 6 50 6 Z"
            fill="url(#mini-ruby-core)"
            stroke="url(#mini-gold-rim)"
            strokeWidth="5"
          />

          {/* INNER CORE MEDALLION */}
          <circle cx="50" cy="45" r="20" fill="#FFF8ED" stroke="url(#mini-gold-rim)" strokeWidth="3" />
          <circle cx="50" cy="45" r="9" fill="#542A5E" />
          <circle cx="50" cy="45" r="3.5" fill="#FFE58F" />
        </svg>
      </div>
    );
  }

  if (size === 'medium') {
    return (
      <div className={`relative inline-flex flex-col items-center justify-center select-none ${className}`}>
        <svg
          width="48"
          height="62"
          viewBox="0 0 100 126"
          fill="none"
          className="drop-shadow-md"
        >
          <defs>
            <linearGradient id="med-gold-rim" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF3B8" />
              <stop offset="25%" stopColor="#F5BA42" />
              <stop offset="50%" stopColor="#C98B1B" />
              <stop offset="75%" stopColor="#FCD561" />
              <stop offset="100%" stopColor="#8C5806" />
            </linearGradient>
            <linearGradient id="med-ruby-core" x1="15%" y1="0%" x2="85%" y2="100%">
              <stop offset="0%" stopColor="#FF7D6B" />
              <stop offset="40%" stopColor="#E24444" />
              <stop offset="80%" stopColor="#8C1B4A" />
              <stop offset="100%" stopColor="#542A5E" />
            </linearGradient>
            <radialGradient id="med-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFEAA7" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#FFEAA7" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* TEARDROP PIN SHADOW */}
          <path
            d="M50 8 C30 8 13 25 13 46 C13 69 41 103 48.7 117 C49.3 118 50.7 118 51.3 117 C59 103 87 69 87 46 C87 25 70 8 50 8 Z"
            fill="rgba(84, 42, 94, 0.25)"
            transform="translate(0, 4)"
          />

          {/* PIN BODY */}
          <path
            d="M50 6 C28 6 11 23 11 45 C11 68 40 102 48.6 117.2 C49.2 118.2 50.8 118.2 51.4 117.2 C60 102 89 68 89 45 C89 23 72 6 50 6 Z"
            fill="url(#med-ruby-core)"
            stroke="url(#med-gold-rim)"
            strokeWidth="5"
          />

          {/* INNER CORE WITH LOTUS */}
          <circle cx="50" cy="45" r="22" fill="#29152C" stroke="url(#med-gold-rim)" strokeWidth="3" />
          <circle cx="50" cy="45" r="20" fill="url(#med-glow)" />

          {/* GOLDEN MANDAPAM LOTUS EMBLEM */}
          <path
            d="M50 32 C53 38 54 44 50 53 C46 44 47 38 50 32 Z"
            fill="#FFE58F"
          />
          <path
            d="M50 51 C43 47 37 42 39 35 C44 38 47 46 50 51 Z"
            fill="#F5BA42"
          />
          <path
            d="M50 51 C57 47 63 42 61 35 C56 38 53 46 50 51 Z"
            fill="#F5BA42"
          />
          <circle cx="50" cy="44" r="3" fill="#FFFDF9" />
        </svg>
      </div>
    );
  }

  // --- HERO 3D SCULPTED PIN WITH RADAR GROUND BEACON ---
  return (
    <div className={`relative flex flex-col items-center justify-center select-none ${className}`}>
      
      {/* 1. GROUND CONTACT BEACON (Concentric Golden Radar Waves) */}
      {showRipple && (
        <div className="absolute -bottom-7 w-48 h-20 flex items-center justify-center pointer-events-none perspective-500">
          
          {/* Ground elliptical base rotated in 3D perspective */}
          <div 
            className="relative w-44 h-16 flex items-center justify-center transform"
            style={{ transform: 'rotateX(72deg)' }}
          >
            {/* Outer Expanding Radar Ring 1 */}
            <div 
              className="absolute inset-0 rounded-full border-2 border-[#D6A84F]/60 animate-ping"
              style={{ animationDuration: '2.8s' }}
            />
            {/* Outer Expanding Radar Ring 2 */}
            <div 
              className="absolute -inset-4 rounded-full border border-[#FF6F61]/45 animate-ping"
              style={{ animationDuration: '3.6s', animationDelay: '1.2s' }}
            />

            {/* Inner Golden Compass Base Ring */}
            <div className="absolute inset-4 rounded-full border-2 border-dashed border-[#D6A84F]/70 bg-gradient-to-r from-[#FFEAA7]/20 via-[#FF6F61]/15 to-[#FFEAA7]/20 shadow-inner" />

            {/* Compass Cardinal Points */}
            <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1 w-1.5 h-1.5 rounded-full bg-[#D6A84F]" />
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1 w-1.5 h-1.5 rounded-full bg-[#D6A84F]" />
            <span className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1 w-1.5 h-1.5 rounded-full bg-[#D6A84F]" />
            <span className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1 w-1.5 h-1.5 rounded-full bg-[#D6A84F]" />

            {/* Ground Contact Target Center */}
            <div className="w-6 h-6 rounded-full bg-[#FF6F61] border-2 border-[#FFE58F] shadow-[0_0_15px_#FF6F61] flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
            </div>
          </div>

          {/* Dynamic Ground Shadow below Pin */}
          <div className={`absolute bottom-3 w-20 h-4 rounded-full blur-[6px] transition-all duration-300 animate-pinShadow ${
            isDark ? 'bg-black/60' : 'bg-[#542A5E]/20'
          }`} />
        </div>
      )}

      {/* 2. LEVITATING 3D PIN CONTAINER */}
      <div 
        className="relative z-10 animate-pinFloat transition-transform duration-300 group cursor-pointer"
        id="attractive-venue-pin"
      >
        {interactive ? (
          <a
            href={EVENT_DATA.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            title={`${EVENT_DATA.venueName}, ${EVENT_DATA.venueTown} • Click to open Google Maps`}
            aria-label="View celebration venue on Google Maps"
            className="block focus:outline-none focus:ring-4 focus:ring-[#D6A84F]/50 rounded-full"
          >
            <PinSvgContent />
          </a>
        ) : (
          <PinSvgContent />
        )}
      </div>

      {/* 3. SUBTLE FLOATING TAP-FOR-MAPS BADGE */}
      {interactive && (
        <div className="mt-4 sm:mt-5 relative z-20">
          <a
            href={EVENT_DATA.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border shadow-sm hover:shadow-md active:scale-97 transition-all text-xs font-bold tracking-wider uppercase group ${
              isDark
                ? 'bg-gradient-to-r from-[#1F0E33] to-[#2B1343] border-[#D6A84F] text-[#FFE58F] shadow-[0_0_15px_rgba(214,168,79,0.25)] hover:border-[#FFE58F]'
                : 'bg-gradient-to-r from-[#FFFDF9] to-[#FFF4E0] border-[#D6A84F] text-[#542A5E]'
            }`}
          >
            <Navigation className={`w-3.5 h-3.5 group-hover:rotate-45 transition-transform ${
              isDark ? 'text-[#FF8A7A]' : 'text-[#FF6F61]'
            }`} />
            <span>{EVENT_DATA.venueName}, {EVENT_DATA.venueTown}</span>
            <ExternalLink className={`w-3 h-3 ${isDark ? 'text-[#FFE58F]' : 'text-[#D6A84F]'}`} />
          </a>
        </div>
      )}

      {/* CSS ANIMATIONS FOR LEVITATION & SYNCHRONIZED SHADOW */}
      <style>{`
        @keyframes pinLevitate {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        @keyframes pinShadowScale {
          0%, 100% {
            transform: scale(1);
            opacity: 0.25;
          }
          50% {
            transform: scale(0.72);
            opacity: 0.12;
          }
        }
        .animate-pinFloat {
          animation: pinLevitate 3.4s ease-in-out infinite;
        }
        .animate-pinShadow {
          animation: pinShadowScale 3.4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

// Internal SVG with rich 3D gold and jewel aesthetics
function PinSvgContent() {
  return (
    <div className="relative group-hover:scale-105 transition-transform duration-300">
      
      {/* AMBIENT AURORA GLOW BEHIND THE PIN */}
      <div className="absolute inset-0 -m-3 rounded-full bg-gradient-to-tr from-[#FF6F61]/35 via-[#D6A84F]/30 to-[#A98BFF]/25 blur-xl pointer-events-none group-hover:opacity-100 opacity-70 transition-opacity" />

      {/* 3D SCULPTED VECTOR PIN */}
      <svg
        width="88"
        height="114"
        viewBox="0 0 100 130"
        fill="none"
        className="drop-shadow-[0_12px_24px_rgba(84,42,94,0.28)]"
      >
        <defs>
          {/* Metallic 24K Gold Bevel Gradient */}
          <linearGradient id="hero-gold-rim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF8D6" />
            <stop offset="20%" stopColor="#F9D468" />
            <stop offset="45%" stopColor="#D99B26" />
            <stop offset="70%" stopColor="#FFF2B2" />
            <stop offset="88%" stopColor="#B07511" />
            <stop offset="100%" stopColor="#6E4402" />
          </linearGradient>

          {/* Inner Gold Lip */}
          <linearGradient id="hero-gold-lip" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFEAA7" />
            <stop offset="50%" stopColor="#F5BA42" />
            <stop offset="100%" stopColor="#8C5806" />
          </linearGradient>

          {/* Royal Crimson-Ruby Jewel Enamel Core */}
          <linearGradient id="hero-ruby-core" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#FF7F73" />
            <stop offset="28%" stopColor="#F24855" />
            <stop offset="60%" stopColor="#C41E47" />
            <stop offset="85%" stopColor="#7E1546" />
            <stop offset="100%" stopColor="#4A144E" />
          </linearGradient>

          {/* Medallion Radial Depth Glow */}
          <radialGradient id="hero-core-depth" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#692257" />
            <stop offset="70%" stopColor="#350E3E" />
            <stop offset="100%" stopColor="#1E0724" />
          </radialGradient>

          {/* Gold Filigree Gradient */}
          <linearGradient id="filigree-gold" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFF5CC" />
            <stop offset="40%" stopColor="#F5C04A" />
            <stop offset="100%" stopColor="#B37C18" />
          </linearGradient>
        </defs>

        {/* 1. DROP SHADOW BASE PATH */}
        <path
          d="M50 8 C28.5 8 11.5 25.5 11.5 47 C11.5 70 41 104 48.6 118.2 C49.3 119.3 50.7 119.3 51.4 118.2 C59 104 88.5 70 88.5 47 C88.5 25.5 71.5 8 50 8 Z"
          fill="rgba(60, 20, 70, 0.2)"
          transform="translate(0, 3)"
        />

        {/* 2. OUTER GOLD BEVEL RIM (Thick Sculptural Edge) */}
        <path
          d="M50 6 C28 6 10 24 10 46 C10 70 41 105 48.5 119.2 C49.2 120.3 50.8 120.3 51.5 119.2 C59 105 90 70 90 46 C90 24 72 6 50 6 Z"
          fill="url(#hero-gold-rim)"
          stroke="#4D2E00"
          strokeWidth="0.8"
        />

        {/* 3. INNER ROYAL RUBY ENAMEL TEARDROP */}
        <path
          d="M50 10 C31 10 15 26 15 46 C15 68 43 100 48.8 113.8 C49.4 114.7 50.6 114.7 51.2 113.8 C57 100 85 68 85 46 C85 26 69 10 50 10 Z"
          fill="url(#hero-ruby-core)"
          stroke="url(#hero-gold-lip)"
          strokeWidth="1.2"
        />

        {/* 4. GLASS CURVED SHEEN (Optical 3D Highlight) */}
        <path
          d="M22 40 C22 25 33 14 48 12 C34 16 26 27 26 41 C26 50 30 58 35 64 C27 57 22 49 22 40 Z"
          fill="rgba(255, 255, 255, 0.42)"
        />

        {/* 5. ORNAMENTAL GOLD ROPE ACCENT RING AROUND MEDALLION */}
        <circle
          cx="50"
          cy="46"
          r="26"
          fill="none"
          stroke="url(#hero-gold-rim)"
          strokeWidth="3.2"
        />
        {/* Rope dots */}
        <circle
          cx="50"
          cy="46"
          r="24"
          fill="none"
          stroke="#FFF2B2"
          strokeWidth="1"
          strokeDasharray="2 3"
        />

        {/* 6. CENTER MEDALLION (Auspicious Deep Velvet Aperture) */}
        <circle
          cx="50"
          cy="46"
          r="22"
          fill="url(#hero-core-depth)"
          stroke="url(#hero-gold-lip)"
          strokeWidth="1.5"
        />

        {/* 7. AUSPICIOUS MANDAPAM / LOTUS CREST (Gold filigree) */}
        <g id="mandapam-crest" transform="translate(0, 1)">
          {/* Base lotus pedestal */}
          <path
            d="M34 56 Q50 62 66 56 Q50 59 34 56 Z"
            fill="url(#filigree-gold)"
          />
          {/* Temple Gopuram / Mandapam Dome Arch */}
          <path
            d="M40 54 C40 40 46 32 50 28 C54 32 60 40 60 54 Z"
            fill="none"
            stroke="url(#filigree-gold)"
            strokeWidth="1.4"
          />
          {/* Kalasam finial at pinnacle */}
          <path
            d="M50 24 L52 28 L48 28 Z"
            fill="#FFF5CC"
          />
          <circle cx="50" cy="23" r="1.5" fill="#FFE58F" />

          {/* Auspicious Sacred Lotus Bloom */}
          {/* Center Petal */}
          <path
            d="M50 33 C53 39 54 46 50 55 C46 46 47 39 50 33 Z"
            fill="url(#filigree-gold)"
          />
          {/* Left Wing Petal */}
          <path
            d="M50 53 C42 49 35 43 38 36 C43 39 47 47 50 53 Z"
            fill="url(#filigree-gold)"
            opacity="0.9"
          />
          {/* Right Wing Petal */}
          <path
            d="M50 53 C58 49 65 43 62 36 C57 39 53 47 50 53 Z"
            fill="url(#filigree-gold)"
            opacity="0.9"
          />

          {/* Central Radiance Pearl */}
          <circle cx="50" cy="46" r="3.2" fill="#FFFDF9" />
          <circle cx="50" cy="46" r="1.8" fill="#FFE58F" />
        </g>

        {/* 8. GOLDEN CORNER SPARKLE STARBURST (Twinkling on shoulder) */}
        <g transform="translate(73, 20)">
          <path
            d="M0 -7 Q0 0 7 0 Q0 0 0 7 Q0 0 -7 0 Q0 0 0 -7 Z"
            fill="#FFF8E0"
            className="animate-pulse"
          />
          <circle cx="0" cy="0" r="1.5" fill="#FFE58F" />
        </g>
      </svg>
    </div>
  );
}
