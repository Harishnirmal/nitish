import { useState, useEffect } from 'react';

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
      className="fixed top-2.5 sm:top-5 inset-x-0 z-40 flex items-center justify-center px-2 sm:px-4 pointer-events-none"
      aria-label="Navigation"
    >
      <nav 
        className="pointer-events-auto flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full backdrop-blur-md transition-all duration-300 bg-[#160B24]/90 border border-[#D6A84F]/60 text-white shadow-[0_6px_24px_-2px_rgba(0,0,0,0.6),0_0_0_1px_rgba(214,168,79,0.35)]"
      >
        {/* SMALL BRAND LOGO / MONOGRAM */}
        <div 
          onClick={() => scrollTo('hero')}
          className="flex items-center gap-0.5 sm:gap-1 px-1.5 sm:px-2 py-0.5 border-r border-[#D6A84F]/30 mr-0.5 cursor-pointer hover:opacity-85 transition-opacity"
          title="Nitish ❤️ Swathy"
        >
          <span className="font-serif-luxury text-xs sm:text-sm font-bold tracking-wider text-[#FFE58F]">
            N
          </span>
          <span className="text-[10px] sm:text-xs text-[#E63946] inline-block animate-pulse">
            ❤️
          </span>
          <span className="font-serif-luxury text-xs sm:text-sm font-bold tracking-wider text-[#FFE58F]">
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
              className={`px-2 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold tracking-wider transition-all cursor-pointer flex items-center gap-1 ${
                isHighlightedItem
                  ? 'bg-gradient-to-r from-[#D6A84F] to-[#FFD166] text-[#291333] font-bold shadow-[0_0_12px_rgba(214,168,79,0.6)] scale-105'
                  : isActive
                  ? 'bg-gradient-to-r from-[#D6A84F] to-[#E5C158] text-[#160B24] font-bold shadow-xs'
                  : 'text-[#F3ECF8]/80 hover:text-[#FFE58F] hover:bg-[#25133A]'
              }`}
            >
              {isHighlightedItem && <span className="animate-pulse text-[10px]">✨</span>}
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </header>
  );
}

