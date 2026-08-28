import { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface NavItem {
  id: string;
  label: string;
}

interface NavbarProps {
  onSelectInvitation?: () => void;
  isInvitationHighlighted?: boolean;
  onSelectEvent?: () => void;
  isEventHighlighted?: boolean;
  onSelectVenue?: () => void;
  isVenueHighlighted?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'hero', label: 'Home' },
  { id: 'invitation', label: 'Invitation' },
  { id: 'event', label: 'Event' },
  { id: 'venue', label: 'Venue' },
];

export function Navbar({ 
  onSelectInvitation, 
  isInvitationHighlighted,
  onSelectEvent,
  isEventHighlighted,
  onSelectVenue,
  isVenueHighlighted,
}: NavbarProps) {
  const [activeSection, setActiveSection] = useState('hero');
  const { theme, isDark, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    if (id === 'invitation' && onSelectInvitation) {
      onSelectInvitation();
    } else if (id === 'event' && onSelectEvent) {
      onSelectEvent();
    } else if (id === 'venue' && onSelectVenue) {
      onSelectVenue();
    }
  };

  return (
    <header 
      className="fixed top-3 sm:top-5 inset-x-0 z-40 flex items-center justify-center px-3 sm:px-4 pointer-events-none"
      aria-label="Navigation"
    >
      <nav 
        className={`pointer-events-auto flex items-center gap-1 sm:gap-2 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full backdrop-blur-md transition-all duration-500 shadow-md ${
          isDark
            ? 'bg-[#160B24]/90 border border-[#D6A84F]/60 text-white'
            : 'bg-[#FFFDF9]/92 border border-[#D6A84F]/45 text-[#29232A]'
        }`}
        style={{
          boxShadow: isDark
            ? '0 6px 24px -2px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(214, 168, 79, 0.35)'
            : '0 4px 20px -2px rgba(84, 42, 94, 0.08), 0 0 0 1px rgba(214, 168, 79, 0.25)',
        }}
      >
        {/* SMALL BRAND LOGO / MONOGRAM */}
        <div 
          onClick={() => scrollTo('hero')}
          className="flex items-center gap-1 px-2 sm:px-2.5 py-0.5 border-r border-[#D6A84F]/30 mr-0.5 cursor-pointer hover:opacity-85 transition-opacity"
          title="Nitish ❤️ Swathy"
        >
          <span className={`font-serif-luxury text-xs sm:text-sm font-bold tracking-wider ${
            isDark ? 'text-[#FFE58F]' : 'text-[#542A5E]'
          }`}>
            N
          </span>
          <span className="text-xs text-[#E63946] inline-block animate-pulse">
            ❤️
          </span>
          <span className={`font-serif-luxury text-xs sm:text-sm font-bold tracking-wider ${
            isDark ? 'text-[#FFE58F]' : 'text-[#542A5E]'
          }`}>
            S
          </span>
        </div>

        {/* NAV ITEMS */}
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          const isHighlightedItem = 
            (item.id === 'invitation' && isInvitationHighlighted) ||
            (item.id === 'event' && isEventHighlighted) ||
            (item.id === 'venue' && isVenueHighlighted);

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              id={`nav-link-${item.id}`}
              className={`px-2 sm:px-3 py-1 rounded-full text-xs font-semibold tracking-wider transition-all cursor-pointer flex items-center gap-1 ${
                isHighlightedItem
                  ? 'bg-gradient-to-r from-[#D6A84F] to-[#FFD166] text-[#291333] font-bold shadow-[0_0_12px_rgba(214,168,79,0.6)] scale-105'
                  : isActive
                  ? isDark
                    ? 'bg-gradient-to-r from-[#D6A84F] to-[#E5C158] text-[#160B24] font-bold shadow-xs'
                    : 'bg-[#542A5E] text-white shadow-2xs'
                  : isDark
                  ? 'text-[#F3ECF8]/80 hover:text-[#FFE58F] hover:bg-[#25133A]'
                  : 'text-[#29232A]/80 hover:text-[#542A5E] hover:bg-[#FFF8ED]'
              }`}
            >
              {isHighlightedItem && <span className="animate-pulse text-[10px]">✨</span>}
              <span>{item.label}</span>
            </button>
          );
        })}

        {/* THEME TOGGLE: DARK MODE & WHITE MODE */}
        <div className="pl-1 sm:pl-1.5 border-l border-[#D6A84F]/30 ml-0.5">
          <button
            type="button"
            onClick={toggleTheme}
            id="btn-theme-toggle"
            aria-label={isDark ? "Switch to White Mode" : "Switch to Dark Mode"}
            title={isDark ? "Switch to White Mode" : "Switch to Dark Mode"}
            className={`group flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-xs font-bold tracking-wider transition-all cursor-pointer active:scale-95 ${
              isDark
                ? 'bg-gradient-to-r from-[#2B1645] to-[#391E5B] text-[#FFE58F] border border-[#D6A84F]/60 shadow-[0_0_10px_rgba(214,168,79,0.3)] hover:border-[#FFE58F]'
                : 'bg-gradient-to-r from-[#FFF8ED] to-[#FFF1DE] text-[#542A5E] border border-[#D6A84F]/60 shadow-2xs hover:border-[#542A5E]'
            }`}
          >
            {isDark ? (
              <>
                <Sun className="w-3.5 h-3.5 text-[#FFD166] group-hover:rotate-90 transition-transform duration-300" />
                <span className="hidden sm:inline text-[11px] font-bold text-[#FFF2B2]">WHITE</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-[#542A5E] group-hover:-rotate-12 transition-transform duration-300" />
                <span className="hidden sm:inline text-[11px] font-bold text-[#542A5E]">DARK</span>
              </>
            )}
          </button>
        </div>
      </nav>
    </header>
  );
}

