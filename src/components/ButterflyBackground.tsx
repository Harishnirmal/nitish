import React, { useState, useEffect, useMemo, useCallback } from 'react';

interface ButterflyBackgroundProps {
  tiltX?: number;
  tiltY?: number;
  reducedMotion?: boolean;
}

interface ButterflyData {
  id: number;
  x: number; // percentage (0 - 100)
  y: number; // percentage (0 - 100)
  scale: number;
  depth: number; // 0.3 (deep back) to 1.3 (foreground)
  palette: 'gold' | 'coral' | 'lavender' | 'mint' | 'rose' | 'sky';
  flightDuration: number;
  flightDelay: number;
  flapSpeed: number;
  pathType: 'figure8' | 'drift' | 'circle' | 'wander' | 'float';
  initialAngle: number;
}

interface SparkleParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
  depth: number;
}

interface ClickButterfly {
  id: number;
  x: number;
  y: number;
  palette: 'gold' | 'coral' | 'lavender';
  angle: number;
}

const PALETTES_LIGHT = {
  gold: {
    wingGradStart: '#FFF6D6',
    wingGradMid: '#F5C242',
    wingGradEnd: '#D69E2E',
    border: '#B7791F',
    vein: 'rgba(255, 255, 255, 0.75)',
    accentSpot: '#FFF',
    glow: 'rgba(245, 194, 66, 0.45)',
  },
  coral: {
    wingGradStart: '#FFEBE6',
    wingGradMid: '#FF8A7A',
    wingGradEnd: '#FF6F61',
    border: '#E04A3A',
    vein: 'rgba(255, 255, 255, 0.8)',
    accentSpot: '#FFF3B0',
    glow: 'rgba(255, 111, 97, 0.45)',
  },
  lavender: {
    wingGradStart: '#F3EEFF',
    wingGradMid: '#C4B5FD',
    wingGradEnd: '#A98BFF',
    border: '#7C3AED',
    vein: 'rgba(255, 255, 255, 0.8)',
    accentSpot: '#FFF',
    glow: 'rgba(169, 139, 255, 0.45)',
  },
  mint: {
    wingGradStart: '#E6FAF4',
    wingGradMid: '#A7F3D0',
    wingGradEnd: '#7DDFC3',
    border: '#10B981',
    vein: 'rgba(255, 255, 255, 0.8)',
    accentSpot: '#FEF08A',
    glow: 'rgba(125, 223, 195, 0.45)',
  },
  rose: {
    wingGradStart: '#FFF1F2',
    wingGradMid: '#FBCFE8',
    wingGradEnd: '#FF8BA7',
    border: '#DB2777',
    vein: 'rgba(255, 255, 255, 0.8)',
    accentSpot: '#FFF',
    glow: 'rgba(255, 139, 167, 0.45)',
  },
  sky: {
    wingGradStart: '#F0F9FF',
    wingGradMid: '#BAE6FD',
    wingGradEnd: '#70C9FF',
    border: '#0284C7',
    vein: 'rgba(255, 255, 255, 0.8)',
    accentSpot: '#FFF',
    glow: 'rgba(112, 201, 255, 0.45)',
  },
};

const PALETTES_DARK = {
  gold: {
    wingGradStart: '#FFF9D2',
    wingGradMid: '#FFD700',
    wingGradEnd: '#E6A100',
    border: '#FFE58F',
    vein: 'rgba(255, 255, 255, 0.95)',
    accentSpot: '#FFF',
    glow: 'rgba(255, 215, 0, 0.75)',
  },
  coral: {
    wingGradStart: '#FFEBE6',
    wingGradMid: '#FF7F66',
    wingGradEnd: '#FF4D4D',
    border: '#FFA39E',
    vein: 'rgba(255, 255, 255, 0.95)',
    accentSpot: '#FFF3B0',
    glow: 'rgba(255, 111, 97, 0.75)',
  },
  lavender: {
    wingGradStart: '#F8F5FF',
    wingGradMid: '#C4B5FD',
    wingGradEnd: '#8B5CF6',
    border: '#D8B4FE',
    vein: 'rgba(255, 255, 255, 0.95)',
    accentSpot: '#FFF',
    glow: 'rgba(168, 85, 247, 0.75)',
  },
  mint: {
    wingGradStart: '#ECFDF5',
    wingGradMid: '#6EE7B7',
    wingGradEnd: '#10B981',
    border: '#A7F3D0',
    vein: 'rgba(255, 255, 255, 0.95)',
    accentSpot: '#FEF08A',
    glow: 'rgba(16, 185, 129, 0.75)',
  },
  rose: {
    wingGradStart: '#FFF1F2',
    wingGradMid: '#F472B6',
    wingGradEnd: '#EC4899',
    border: '#FBCFE8',
    vein: 'rgba(255, 255, 255, 0.95)',
    accentSpot: '#FFF',
    glow: 'rgba(236, 72, 153, 0.75)',
  },
  sky: {
    wingGradStart: '#F0F9FF',
    wingGradMid: '#38BDF8',
    wingGradEnd: '#0284C7',
    border: '#BAE6FD',
    vein: 'rgba(255, 255, 255, 0.95)',
    accentSpot: '#FFF',
    glow: 'rgba(56, 189, 248, 0.75)',
  },
};

export function ButterflyBackground({
  tiltX = 0,
  tiltY = 0,
  reducedMotion = false,
}: ButterflyBackgroundProps) {
  const PALETTES = PALETTES_DARK;

  // Responsive mobile optimization check
  const [isMobile, setIsMobile] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < 768;
  });

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Click-spawned interactive butterflies (strictly capped on mobile for performance)
  const [clickButterflies, setClickButterflies] = useState<ClickButterfly[]>([]);

  // Flock of atmospheric butterflies - dynamically streamlined for mobile
  const allButterflies: ButterflyData[] = useMemo(() => [
    // Top-left sky realm
    { id: 1, x: 6, y: 12, scale: 0.85, depth: 1.0, palette: 'gold', flightDuration: 15, flightDelay: 0, flapSpeed: 0.34, pathType: 'wander', initialAngle: 18 },
    { id: 2, x: 18, y: 8, scale: 0.7, depth: 0.6, palette: 'coral', flightDuration: 18, flightDelay: 3, flapSpeed: 0.38, pathType: 'drift', initialAngle: -22 },
    { id: 3, x: 26, y: 22, scale: 0.55, depth: 0.4, palette: 'lavender', flightDuration: 22, flightDelay: 1.5, flapSpeed: 0.42, pathType: 'wander', initialAngle: 30 },

    // Top-right sky realm
    { id: 4, x: 90, y: 10, scale: 0.85, depth: 1.0, palette: 'coral', flightDuration: 16, flightDelay: 1, flapSpeed: 0.36, pathType: 'drift', initialAngle: -15 },
    { id: 5, x: 78, y: 18, scale: 0.65, depth: 0.5, palette: 'gold', flightDuration: 20, flightDelay: 4, flapSpeed: 0.40, pathType: 'drift', initialAngle: 25 },
    { id: 6, x: 92, y: 28, scale: 0.8, depth: 0.8, palette: 'rose', flightDuration: 15, flightDelay: 2, flapSpeed: 0.36, pathType: 'circle', initialAngle: -40 },

    // Mid-canvas framing outer margins (never covering text)
    { id: 7, x: 5, y: 46, scale: 0.8, depth: 0.8, palette: 'mint', flightDuration: 19, flightDelay: 5, flapSpeed: 0.38, pathType: 'float', initialAngle: 12 },
    { id: 8, x: 14, y: 58, scale: 0.6, depth: 0.5, palette: 'sky', flightDuration: 21, flightDelay: 0.5, flapSpeed: 0.44, pathType: 'wander', initialAngle: -20 },
    { id: 9, x: 94, y: 52, scale: 0.8, depth: 0.9, palette: 'lavender', flightDuration: 17, flightDelay: 3.5, flapSpeed: 0.36, pathType: 'wander', initialAngle: -28 },
    { id: 10, x: 84, y: 64, scale: 0.65, depth: 0.6, palette: 'coral', flightDuration: 23, flightDelay: 6, flapSpeed: 0.39, pathType: 'drift', initialAngle: 35 },

    // Lower atmosphere
    { id: 11, x: 8, y: 84, scale: 0.75, depth: 0.8, palette: 'gold', flightDuration: 18, flightDelay: 2, flapSpeed: 0.38, pathType: 'wander', initialAngle: 10 },
    { id: 12, x: 22, y: 90, scale: 0.5, depth: 0.4, palette: 'rose', flightDuration: 24, flightDelay: 4, flapSpeed: 0.45, pathType: 'float', initialAngle: -15 },
    { id: 13, x: 90, y: 86, scale: 0.8, depth: 0.9, palette: 'mint', flightDuration: 19, flightDelay: 1, flapSpeed: 0.36, pathType: 'wander', initialAngle: 45 },
    { id: 14, x: 76, y: 92, scale: 0.6, depth: 0.5, palette: 'gold', flightDuration: 22, flightDelay: 7, flapSpeed: 0.42, pathType: 'drift', initialAngle: -30 },

    // Distant ethereal horizon butterflies
    { id: 15, x: 38, y: 6, scale: 0.45, depth: 0.3, palette: 'gold', flightDuration: 26, flightDelay: 8, flapSpeed: 0.48, pathType: 'drift', initialAngle: 15 },
    { id: 16, x: 64, y: 8, scale: 0.45, depth: 0.3, palette: 'sky', flightDuration: 28, flightDelay: 9, flapSpeed: 0.48, pathType: 'float', initialAngle: -12 },
  ], []);

  // For smartphones, render 4 atmospheric perimeter butterflies for 60fps silky loading
  const butterflies = useMemo(() => {
    if (isMobile) {
      return [allButterflies[0], allButterflies[3], allButterflies[10], allButterflies[12]];
    }
    return allButterflies;
  }, [isMobile, allButterflies]);

  // Ambient fairy dust sparkles drifting near flight trails (lean on mobile)
  const sparkles: SparkleParticle[] = useMemo(() => {
    const fullSparkles = [
      { id: 1, x: 12, y: 16, size: 14, delay: 0, duration: 2.8, depth: 1.0 },
      { id: 2, x: 20, y: 12, size: 10, delay: 1.2, duration: 3.4, depth: 0.6 },
      { id: 3, x: 84, y: 14, size: 16, delay: 0.7, duration: 2.5, depth: 1.2 },
      { id: 4, x: 90, y: 22, size: 12, delay: 2.1, duration: 3.0, depth: 0.8 },
      { id: 5, x: 7, y: 52, size: 12, delay: 1.8, duration: 3.2, depth: 0.9 },
      { id: 6, x: 92, y: 58, size: 15, delay: 0.4, duration: 2.6, depth: 1.1 },
      { id: 7, x: 15, y: 85, size: 13, delay: 1.5, duration: 3.1, depth: 0.8 },
      { id: 8, x: 86, y: 88, size: 14, delay: 2.5, duration: 2.9, depth: 0.9 },
    ];
    return isMobile ? fullSparkles.slice(0, 3) : fullSparkles;
  }, [isMobile]);

  // Soft floral petals drifting in the breeze
  const petals = useMemo(() => {
    const fullPetals = [
      { id: 1, x: 16, y: 18, color: '#FFB38A', size: 14, rot: 32, dur: 7, depth: 0.9 },
      { id: 2, x: 86, y: 24, color: '#FF6F61', size: 16, rot: -45, dur: 8, depth: 1.0 },
      { id: 3, x: 8, y: 62, color: '#A98BFF', size: 13, rot: 60, dur: 9, depth: 0.7 },
      { id: 4, x: 93, y: 68, color: '#FFB38A', size: 15, rot: -20, dur: 7.5, depth: 0.8 },
    ];
    return isMobile ? fullPetals.slice(0, 2) : fullPetals;
  }, [isMobile]);

  // Handle tap/click to spawn a gentle fluttering butterfly
  const handleGlobalClick = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest('button, a, input, select, textarea, #hero-3d-card, [role="button"]')) {
      return;
    }

    const xPercent = (e.clientX / window.innerWidth) * 100;
    const yPercent = (e.clientY / window.innerHeight) * 100;
    const palettes: Array<'gold' | 'coral' | 'lavender'> = ['gold', 'coral', 'lavender'];
    const selectedPalette = palettes[Math.floor(Math.random() * palettes.length)];
    const angle = (Math.random() * 40) - 20;

    const newButterfly: ClickButterfly = {
      id: Date.now() + Math.random(),
      x: xPercent,
      y: yPercent,
      palette: selectedPalette,
      angle,
    };

    // Mobile limits active click butterflies to 1 to maintain maximum smoothness
    setClickButterflies((prev) => [...prev.slice(isMobile ? 0 : -2), newButterfly]);
  }, [isMobile]);

  useEffect(() => {
    window.addEventListener('click', handleGlobalClick);
    return () => window.removeEventListener('click', handleGlobalClick);
  }, [handleGlobalClick]);

  // Clean up click-spawned butterflies after their flyaway animation
  useEffect(() => {
    if (clickButterflies.length === 0) return;
    const timer = setTimeout(() => {
      setClickButterflies((prev) => prev.slice(1));
    }, 3800);
    return () => clearTimeout(timer);
  }, [clickButterflies]);

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* 1. SOFT ETHEREAL AURORA GLOWS IN BACKGROUND */}
      <div className="absolute top-[-10%] left-[-10%] w-[55vw] h-[55vw] rounded-full bg-gradient-to-br from-[#7928CA]/22 via-[#542A5E]/10 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute top-[25%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-bl from-[#D6A84F]/18 via-[#C4953B]/5 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[10%] w-[45vw] h-[45vw] rounded-full bg-gradient-to-tr from-[#38BDF8]/15 via-[#1E40AF]/10 to-transparent blur-3xl pointer-events-none" />
      
      {/* TWINKLING STARRY NIGHT STARS */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        {(isMobile 
          ? [
              { top: '8%', left: '15%', size: 2, delay: 0 },
              { top: '16%', left: '75%', size: 2, delay: 0.5 },
              { top: '48%', left: '18%', size: 2, delay: 0.9 },
              { top: '68%', left: '82%', size: 1.5, delay: 2.5 },
              { top: '85%', left: '35%', size: 2.5, delay: 1.6 },
            ]
          : [
              { top: '8%', left: '15%', size: 2, delay: 0 },
              { top: '12%', left: '42%', size: 3, delay: 1.2 },
              { top: '16%', left: '75%', size: 2, delay: 0.5 },
              { top: '22%', left: '88%', size: 2.5, delay: 2.1 },
              { top: '35%', left: '6%', size: 1.5, delay: 1.8 },
              { top: '48%', left: '18%', size: 2, delay: 0.9 },
              { top: '55%', left: '92%', size: 2.5, delay: 1.4 },
              { top: '68%', left: '82%', size: 1.5, delay: 2.5 },
              { top: '75%', left: '12%', size: 2, delay: 0.7 },
              { top: '85%', left: '35%', size: 2.5, delay: 1.6 },
              { top: '90%', left: '68%', size: 2, delay: 2.3 },
            ]
        ).map((star, idx) => (
          <div
            key={idx}
            className="absolute rounded-full bg-[#FFF2B2] animate-pulse"
            style={{
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
              height: `${star.size}px`,
              boxShadow: '0 0 6px 1px rgba(255, 242, 178, 0.8)',
              animationDelay: `${star.delay}s`,
              animationDuration: '3s',
            }}
          />
        ))}
      </div>

      {/* 2. ATMOSPHERIC FLOCK OF 3D BUTTERFLIES */}
      {butterflies.map((b) => {
        const pal = PALETTES[b.palette];
        // 3D Parallax offset based on depth layer
        const px = reducedMotion ? 0 : tiltX * 36 * b.depth;
        const py = reducedMotion ? 0 : tiltY * 36 * b.depth;
        const opacity = b.depth > 1 ? 0.95 : b.depth < 0.5 ? 0.42 : 0.78;
        const blur = b.depth < 0.4 ? 'blur(1.5px)' : 'none';

        return (
          <div
            key={b.id}
            className="absolute transition-transform duration-500 ease-out"
            style={{
              left: `${b.x}%`,
              top: `${b.y}%`,
              transform: `translate3d(${px}px, ${py}px, 0)`,
              willChange: 'transform',
              opacity,
              filter: blur,
            }}
          >
            {/* FLIGHT TRAJECTORY PATH WRAPPER */}
            <div
              style={{
                animation: reducedMotion
                  ? 'none'
                  : `butterflyFlight_${b.pathType} ${b.flightDuration}s ease-in-out infinite alternate ${b.flightDelay}s`,
                transformOrigin: 'center center',
                willChange: 'transform',
              }}
            >
              {/* BUTTERFLY 3D MODEL */}
              <div
                className="relative inline-block select-none"
                style={{
                  transform: `scale(${b.scale}) rotate(${b.initialAngle}deg)`,
                  perspective: '800px',
                  transformStyle: 'preserve-3d',
                }}
              >
                {/* SUBTLE GLOW SHADOW */}
                <div
                  className="absolute inset-0 rounded-full blur-md opacity-60"
                  style={{ backgroundColor: pal.glow }}
                />

                <div className="relative flex items-center justify-center">
                  {/* LEFT WING */}
                  <div
                    className="origin-right"
                    style={{
                      transformStyle: 'preserve-3d',
                      animation: reducedMotion
                        ? 'none'
                        : `wingFlapLeft ${b.flapSpeed}s ease-in-out infinite alternate`,
                    }}
                  >
                    <svg
                      width="34"
                      height="46"
                      viewBox="0 0 34 46"
                      fill="none"
                      className="drop-shadow-xs"
                    >
                      <defs>
                        <linearGradient id={`grad-left-${b.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor={pal.wingGradStart} stopOpacity="0.95" />
                          <stop offset="55%" stopColor={pal.wingGradMid} stopOpacity="0.9" />
                          <stop offset="100%" stopColor={pal.wingGradEnd} stopOpacity="0.95" />
                        </linearGradient>
                      </defs>

                      {/* Forewing */}
                      <path
                        d="M32 24 C28 10 16 0 2 2 C-2 5 2 16 12 24 C18 28 28 26 32 24 Z"
                        fill={`url(#grad-left-${b.id})`}
                        stroke={pal.border}
                        strokeWidth="0.85"
                      />
                      {/* Hindwing */}
                      <path
                        d="M32 24 C26 30 18 42 6 44 C2 44 4 34 16 28 C22 25 28 24 32 24 Z"
                        fill={`url(#grad-left-${b.id})`}
                        stroke={pal.border}
                        strokeWidth="0.8"
                      />
                      {/* Veins */}
                      <path d="M32 24 C22 14 12 8 4 6" stroke={pal.vein} strokeWidth="0.75" />
                      <path d="M22 18 C16 14 8 14 3 16" stroke={pal.vein} strokeWidth="0.5" />
                      <path d="M32 24 C24 32 14 36 8 40" stroke={pal.vein} strokeWidth="0.65" />
                      {/* Edge accent pearl */}
                      <circle cx="6" cy="6" r="1.5" fill={pal.accentSpot} />
                      <circle cx="10" cy="38" r="1.2" fill={pal.accentSpot} />
                    </svg>
                  </div>

                  {/* SLENDER BODY & ANTENNAE */}
                  <div className="relative z-10 mx-[-2px] flex flex-col items-center">
                    {/* Antennae */}
                    <div className="flex justify-between w-4 h-3.5 -mb-1">
                      <div className="w-2 h-3.5 border-t border-l border-[#542A5E] rounded-tl-full transform -rotate-15 relative">
                        <span className="w-1 h-1 rounded-full bg-[#D6A84F] absolute -top-0.5 -left-0.5" />
                      </div>
                      <div className="w-2 h-3.5 border-t border-r border-[#542A5E] rounded-tr-full transform rotate-15 relative">
                        <span className="w-1 h-1 rounded-full bg-[#D6A84F] absolute -top-0.5 -right-0.5" />
                      </div>
                    </div>
                    {/* Head */}
                    <div className="w-2 h-2 rounded-full bg-gradient-to-b from-[#7A3E8A] to-[#451F4E] border border-[#D6A84F]/40 shadow-xs" />
                    {/* Thorax and Abdomen */}
                    <div className="w-1.5 h-6 rounded-full bg-gradient-to-b from-[#451F4E] via-[#542A5E] to-[#36163F] border-x border-[#D6A84F]/30" />
                  </div>

                  {/* RIGHT WING */}
                  <div
                    className="origin-left"
                    style={{
                      transformStyle: 'preserve-3d',
                      animation: reducedMotion
                        ? 'none'
                        : `wingFlapRight ${b.flapSpeed}s ease-in-out infinite alternate`,
                    }}
                  >
                    <svg
                      width="34"
                      height="46"
                      viewBox="0 0 34 46"
                      fill="none"
                      className="drop-shadow-xs"
                    >
                      <defs>
                        <linearGradient id={`grad-right-${b.id}`} x1="100%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor={pal.wingGradStart} stopOpacity="0.95" />
                          <stop offset="55%" stopColor={pal.wingGradMid} stopOpacity="0.9" />
                          <stop offset="100%" stopColor={pal.wingGradEnd} stopOpacity="0.95" />
                        </linearGradient>
                      </defs>

                      {/* Forewing */}
                      <path
                        d="M2 24 C6 10 18 0 32 2 C36 5 32 16 22 24 C16 28 6 26 2 24 Z"
                        fill={`url(#grad-right-${b.id})`}
                        stroke={pal.border}
                        strokeWidth="0.85"
                      />
                      {/* Hindwing */}
                      <path
                        d="M2 24 C8 30 16 42 28 44 C32 44 30 34 18 28 C12 25 6 24 2 24 Z"
                        fill={`url(#grad-right-${b.id})`}
                        stroke={pal.border}
                        strokeWidth="0.8"
                      />
                      {/* Veins */}
                      <path d="M2 24 C12 14 22 8 30 6" stroke={pal.vein} strokeWidth="0.75" />
                      <path d="M12 18 C18 14 26 14 31 16" stroke={pal.vein} strokeWidth="0.5" />
                      <path d="M2 24 C10 32 20 36 26 40" stroke={pal.vein} strokeWidth="0.65" />
                      {/* Edge accent pearl */}
                      <circle cx="28" cy="6" r="1.5" fill={pal.accentSpot} />
                      <circle cx="24" cy="38" r="1.2" fill={pal.accentSpot} />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* 3. CLICK-SPAWNED INTERACTIVE BUTTERFLIES (DELIGHTFUL USER FEEDBACK) */}
      {clickButterflies.map((cb) => {
        const pal = PALETTES[cb.palette];
        return (
          <div
            key={cb.id}
            className="absolute pointer-events-none"
            style={{
              left: `${cb.x}%`,
              top: `${cb.y}%`,
              animation: 'clickButterflyFlight 4s cubic-bezier(0.25, 1, 0.5, 1) forwards',
              zIndex: 30,
            }}
          >
            <div
              className="relative inline-block select-none"
              style={{
                transform: `scale(1.05) rotate(${cb.angle}deg)`,
                perspective: '600px',
                transformStyle: 'preserve-3d',
              }}
            >
              <div
                className="absolute inset-0 rounded-full blur-md opacity-75"
                style={{ backgroundColor: pal.glow }}
              />
              <div className="relative flex items-center justify-center">
                {/* Left wing */}
                <div
                  className="origin-right"
                  style={{
                    transformStyle: 'preserve-3d',
                    animation: 'wingFlapLeft 0.26s ease-in-out infinite alternate',
                  }}
                >
                  <svg width="28" height="38" viewBox="0 0 34 46" fill="none">
                    <path
                      d="M32 24 C28 10 16 0 2 2 C-2 5 2 16 12 24 C18 28 28 26 32 24 Z"
                      fill={pal.wingGradMid}
                      stroke={pal.border}
                      strokeWidth="1"
                    />
                    <path
                      d="M32 24 C26 30 18 42 6 44 C2 44 4 34 16 28 C22 25 28 24 32 24 Z"
                      fill={pal.wingGradEnd}
                      stroke={pal.border}
                      strokeWidth="1"
                    />
                  </svg>
                </div>
                {/* Body */}
                <div className="w-1.5 h-6 rounded-full bg-[#542A5E] mx-[-1px] border-x border-[#D6A84F]/50" />
                {/* Right wing */}
                <div
                  className="origin-left"
                  style={{
                    transformStyle: 'preserve-3d',
                    animation: 'wingFlapRight 0.26s ease-in-out infinite alternate',
                  }}
                >
                  <svg width="28" height="38" viewBox="0 0 34 46" fill="none">
                    <path
                      d="M2 24 C6 10 18 0 32 2 C36 5 32 16 22 24 C16 28 6 26 2 24 Z"
                      fill={pal.wingGradMid}
                      stroke={pal.border}
                      strokeWidth="1"
                    />
                    <path
                      d="M2 24 C8 30 16 42 28 44 C32 44 30 34 18 28 C12 25 6 24 2 24 Z"
                      fill={pal.wingGradEnd}
                      stroke={pal.border}
                      strokeWidth="1"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* 4. FAIRY DUST GOLDEN SPARKLES */}
      {sparkles.map((s) => {
        const px = reducedMotion ? 0 : tiltX * 24 * s.depth;
        const py = reducedMotion ? 0 : tiltY * 24 * s.depth;

        return (
          <div
            key={s.id}
            className="absolute transition-transform duration-300 ease-out"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              transform: `translate(${px}px, ${py}px)`,
            }}
          >
            <svg
              width={s.size}
              height={s.size}
              viewBox="0 0 24 24"
              fill="none"
              style={{
                animation: reducedMotion
                  ? 'none'
                  : `fairySparkle ${s.duration}s ease-in-out infinite ${s.delay}s`,
              }}
            >
              <path
                d="M12 0 Q12 12 24 12 Q12 12 12 24 Q12 12 0 12 Q12 12 12 0 Z"
                fill="#D6A84F"
              />
              <circle cx="12" cy="12" r="2.5" fill="#FFF8ED" />
            </svg>
          </div>
        );
      })}

      {/* 5. GENTLE FLOATING FLORAL PETALS */}
      {petals.map((p) => {
        const px = reducedMotion ? 0 : tiltX * 28 * p.depth;
        const py = reducedMotion ? 0 : tiltY * 28 * p.depth;

        return (
          <div
            key={p.id}
            className="absolute transition-transform duration-500 ease-out"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              transform: `translate(${px}px, ${py}px) rotate(${p.rot}deg)`,
              opacity: 0.7,
            }}
          >
            <svg
              width={p.size}
              height={p.size * 1.5}
              viewBox="0 0 24 36"
              fill="none"
              style={{
                animation: reducedMotion
                  ? 'none'
                  : `floatPetalBreeze ${p.dur}s ease-in-out infinite alternate`,
              }}
            >
              <path
                d="M12 2 C18 10 24 22 12 34 C0 22 6 10 12 2 Z"
                fill={p.color}
                fillOpacity="0.82"
              />
              <path d="M12 4 L12 30" stroke="#FFF" strokeWidth="0.8" strokeOpacity="0.6" />
            </svg>
          </div>
        );
      })}

      {/* CSS KEYFRAMES FOR 3D FLAPPING AND FLIGHT DYNAMICS */}
      <style>{`
        /* 3D WING FLAP OSCILLATIONS */
        @keyframes wingFlapLeft {
          0% {
            transform: rotateY(0deg) rotateZ(0deg);
          }
          100% {
            transform: rotateY(68deg) rotateZ(10deg);
          }
        }
        @keyframes wingFlapRight {
          0% {
            transform: rotateY(0deg) rotateZ(0deg);
          }
          100% {
            transform: rotateY(-68deg) rotateZ(-10deg);
          }
        }

        /* FLIGHT TRAJECTORIES */
        @keyframes butterflyFlight_figure8 {
          0% {
            transform: translate(0px, 0px) rotate(6deg);
          }
          25% {
            transform: translate(45px, -35px) rotate(24deg);
          }
          50% {
            transform: translate(90px, 8px) rotate(-12deg);
          }
          75% {
            transform: translate(35px, 40px) rotate(-26deg);
          }
          100% {
            transform: translate(0px, 0px) rotate(6deg);
          }
        }

        @keyframes butterflyFlight_drift {
          0% {
            transform: translate(-30px, 20px) rotate(14deg);
          }
          33% {
            transform: translate(25px, -25px) rotate(26deg);
          }
          66% {
            transform: translate(65px, -50px) rotate(10deg);
          }
          100% {
            transform: translate(-30px, 20px) rotate(14deg);
          }
        }

        @keyframes butterflyFlight_circle {
          0% {
            transform: translate(0px, 0px) rotate(0deg);
          }
          25% {
            transform: translate(35px, -30px) rotate(18deg);
          }
          50% {
            transform: translate(0px, -60px) rotate(0deg);
          }
          75% {
            transform: translate(-35px, -30px) rotate(-18deg);
          }
          100% {
            transform: translate(0px, 0px) rotate(0deg);
          }
        }

        @keyframes butterflyFlight_wander {
          0% {
            transform: translate(0px, 0px) rotate(0deg);
          }
          20% {
            transform: translate(-28px, -22px) rotate(-16deg);
          }
          40% {
            transform: translate(20px, -48px) rotate(14deg);
          }
          60% {
            transform: translate(42px, -18px) rotate(22deg);
          }
          80% {
            transform: translate(12px, 16px) rotate(-8deg);
          }
          100% {
            transform: translate(0px, 0px) rotate(0deg);
          }
        }

        @keyframes butterflyFlight_float {
          0% {
            transform: translate(0px, 0px) rotate(4deg);
          }
          50% {
            transform: translate(22px, -35px) rotate(16deg);
          }
          100% {
            transform: translate(0px, 0px) rotate(4deg);
          }
        }

        /* CLICK-SPAWNED FLYAWAY */
        @keyframes clickButterflyFlight {
          0% {
            transform: translate(0, 0) scale(0.6);
            opacity: 1;
          }
          30% {
            transform: translate(30px, -70px) scale(1.1);
            opacity: 1;
          }
          70% {
            transform: translate(80px, -190px) scale(0.9);
            opacity: 0.85;
          }
          100% {
            transform: translate(140px, -320px) scale(0.4);
            opacity: 0;
          }
        }

        /* FAIRY SPARKLE PULSE */
        @keyframes fairySparkle {
          0%, 100% {
            transform: scale(0.7);
            opacity: 0.25;
          }
          50% {
            transform: scale(1.25);
            opacity: 0.95;
            filter: drop-shadow(0 0 6px #F5C242);
          }
        }

        /* PETAL BREEZE DRIFT */
        @keyframes floatPetalBreeze {
          0% {
            transform: translateY(0px) rotate(0deg);
          }
          100% {
            transform: translateY(-16px) rotate(12deg);
          }
        }
      `}</style>
    </div>
  );
}
