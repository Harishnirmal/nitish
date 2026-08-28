import { useState } from 'react';
import { useParallax } from './hooks/useParallax';
import { Navbar } from './components/Navbar';
import { ButterflyBackground } from './components/ButterflyBackground';
import { InvitationCard } from './components/InvitationCard';
import { CardModal } from './components/CardModal';
import { EventQuickInfo } from './components/EventQuickInfo';
import { CountdownTimer } from './components/CountdownTimer';
import { VenueSection } from './components/VenueSection';
import { Sparkles, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function App() {
  const parallax = useParallax();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [highlightedSections, setHighlightedSections] = useState({
    invitation: false,
    event: false,
    venue: false,
  });

  // Auspicious celebration shower (gold and coral sparkles)
  const triggerCelebration = () => {
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.55 },
      colors: ['#FF6F61', '#FFB38A', '#D6A84F', '#FFEAA7', '#FFE58F'],
      disableForReducedMotion: true,
    });
  };

  // INVITATION HIGHLIGHT HANDLERS
  const handleToggleInvitation = () => {
    setHighlightedSections((prev) => {
      const next = !prev.invitation;
      if (next) triggerCelebration();
      return { ...prev, invitation: next };
    });
  };

  const handleSelectInvitation = () => {
    setHighlightedSections({ invitation: true, event: false, venue: false });
    triggerCelebration();
  };

  // EVENT HIGHLIGHT HANDLERS
  const handleToggleEvent = () => {
    setHighlightedSections((prev) => {
      const next = !prev.event;
      if (next) triggerCelebration();
      return { ...prev, event: next };
    });
  };

  const handleSelectEvent = () => {
    setHighlightedSections({ invitation: false, event: true, venue: false });
    triggerCelebration();
  };

  // VENUE HIGHLIGHT HANDLERS
  const handleToggleVenue = () => {
    setHighlightedSections((prev) => {
      const next = !prev.venue;
      if (next) triggerCelebration();
      return { ...prev, venue: next };
    });
  };

  const handleSelectVenue = () => {
    setHighlightedSections({ invitation: false, event: false, venue: true });
    triggerCelebration();
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden font-sans-clean bg-[#0C0514] text-[#FFFDF8] selection:bg-[#D6A84F]/30 selection:text-[#FFE58F]">
      
      {/* 3D BUTTERFLY BACKGROUND & PARALLAX EFFECT */}
      <ButterflyBackground
        tiltX={parallax.x}
        tiltY={parallax.y}
        reducedMotion={parallax.reducedMotion}
      />

      {/* MINIMAL FLOATING NAVIGATION */}
      <Navbar 
        onSelectInvitation={handleSelectInvitation}
        isInvitationHighlighted={highlightedSections.invitation}
        onSelectEvent={handleSelectEvent}
        isEventHighlighted={highlightedSections.event}
        onSelectVenue={handleSelectVenue}
        isVenueHighlighted={highlightedSections.venue}
      />

      {/* =========================================================
          HERO SECTION: FIRST SCREEN WITH 3D INVITATION CARD
          ========================================================= */}
      <main 
        id="hero"
        className="relative min-h-screen flex flex-col items-center justify-start pt-16 sm:pt-22 pb-12 sm:pb-16 px-2.5 sm:px-6 z-10"
      >
        {/* TOP EDITORIAL TITLE TAG */}
        <div className="text-center mb-4 sm:mb-7 animate-in fade-in duration-700">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full border shadow-xs backdrop-blur-xs bg-[#180C26]/90 border-[#D6A84F]/50 text-[#FFE58F]">
            <Sparkles className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-[#D6A84F]" />
            <span className="text-[10px] sm:text-xs font-semibold tracking-[0.2em] sm:tracking-[0.22em] uppercase">
              Digital Engagement Invitation
            </span>
            <Sparkles className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-[#D6A84F]" />
          </div>
        </div>

        {/* HERO COMPOSITION WRAPPER */}
        <div className="relative w-full max-w-4xl mx-auto flex flex-col items-center">

          {/* 3D INVITATION CARD (THE HERO ELEMENT) */}
          <div id="invitation" className="relative z-20 w-full">
            <InvitationCard
              tiltX={parallax.x}
              tiltY={parallax.y}
              isHovered={parallax.isHovered}
              isDragging={parallax.isDragging}
              isHighlighted={highlightedSections.invitation}
              onToggleHighlight={handleToggleInvitation}
              onExpand={() => setIsModalOpen(true)}
              handlers={parallax.handlers}
            />
          </div>

        </div>

      </main>


      {/* =========================================================
          SECTION 2: QUICK EVENT INFORMATION (SAVE THE DATE)
          ========================================================= */}
      <div className="relative z-20 bg-gradient-to-b from-transparent via-[#180B26]/60 to-transparent">
        <EventQuickInfo 
          isHighlighted={highlightedSections.event}
          onToggleHighlight={handleToggleEvent}
        />
      </div>


      {/* =========================================================
          SECTION 3: AUSPICIOUS COUNTDOWN TIMER
          ========================================================= */}
      <div className="relative z-20">
        <CountdownTimer />
      </div>


      {/* =========================================================
          SECTION 4: CELEBRATION VENUE & MAPS
          ========================================================= */}
      <div className="relative z-20">
        <VenueSection 
          isHighlighted={highlightedSections.venue}
          onToggleHighlight={handleToggleVenue}
        />
      </div>


      {/* =========================================================
          FOOTER WITH WARM BLESSING & MONOGRAM
          ========================================================= */}
      <footer className="relative z-20 py-10 sm:py-12 px-4 text-center border-t border-[#D6A84F]/30 bg-[#0A0410]/80">
        <div className="max-w-md mx-auto flex flex-col items-center">
          
          <div className="w-10 h-10 rounded-full border flex items-center justify-center mb-3 shadow-2xs bg-[#1E0D30] border-[#D6A84F]/50 text-[#FF8A7A]">
            <Heart className="w-5 h-5 fill-current" />
          </div>

          <p className="font-serif-luxury text-xl sm:text-2xl font-bold text-[#FFE58F]">
            Nitish Balaji & Swathy
          </p>

          <p className="text-xs sm:text-sm font-medium tracking-wide mt-1 max-w-xs text-[#D4C3E2]/75">
            Your presence and blessings will make our special day even more auspicious and memorable.
          </p>

          <div className="mt-4 pt-4 border-t w-36 flex items-center justify-center gap-1.5 text-[11px] font-semibold tracking-widest uppercase border-[#D6A84F]/25 text-[#FFE58F]/75">
            <span>Sunday, 13 Sept 2026</span>
          </div>

        </div>
      </footer>


      {/* =========================================================
          FULLSCREEN EXPANDED INVITATION MODAL
          ========================================================= */}
      <CardModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        isHighlighted={highlightedSections.invitation}
        onToggleHighlight={handleToggleInvitation}
      />

    </div>
  );
}
