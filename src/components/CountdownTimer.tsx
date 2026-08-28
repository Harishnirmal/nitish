import { useEffect, useState } from 'react';
import { EVENT_DATA } from '../types';
import { useTheme } from '../context/ThemeContext';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

export function CountdownTimer() {
  const { isDark } = useTheme();
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calculateTimeLeft());

  function calculateTimeLeft(): TimeLeft {
    // Target: 13 September 2026 10:45 AM
    const target = new Date('2026-09-13T10:45:00').getTime();
    const now = Date.now();
    const difference = target - now;

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: true };
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / 1000 / 60) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    return { days, hours, minutes, seconds, isComplete: false };
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeBlocks = [
    { label: 'DAYS', value: timeLeft.days },
    { label: 'HOURS', value: timeLeft.hours },
    { label: 'MINUTES', value: timeLeft.minutes },
    { label: 'SECONDS', value: timeLeft.seconds },
  ];

  return (
    <section 
      className="py-12 px-4 sm:px-6 max-w-4xl mx-auto text-center"
      aria-label="Ceremony Countdown"
    >
      {/* SECTION SUBTITLE */}
      <div className="mb-6">
        <p className={`text-xs font-bold tracking-[0.26em] uppercase ${
          isDark ? 'text-[#FFE58F]/90' : 'text-[#542A5E]/80'
        }`}>
          COUNTDOWN TO THE CEREMONY
        </p>
      </div>

      {/* 3D COUNTDOWN CARDS GRID */}
      <div className="grid grid-cols-4 gap-2.5 sm:gap-6 max-w-xl mx-auto">
        {timeBlocks.map((block) => {
          // Format with leading zero if single digit (except days if > 99)
          const displayVal = block.value < 10 && block.label !== 'DAYS' 
            ? `0${block.value}` 
            : String(block.value);

          return (
            <div
              key={block.label}
              className="relative group perspective-1000"
            >
              {/* 3D COUNTDOWN CARD */}
              <div 
                className={`rounded-xl sm:rounded-2xl p-3 sm:p-5 border transition-all flex flex-col items-center justify-center relative overflow-hidden ${
                  isDark
                    ? 'bg-gradient-to-b from-[#1F0E33] to-[#150A22] border-[#D6A84F]/60 shadow-lg group-hover:border-[#FFE58F]'
                    : 'bg-gradient-to-b from-[#FFFDF9] to-[#FFF6EA] border-[#D6A84F]/40 shadow-xs group-hover:shadow-md'
                }`}
                style={{
                  boxShadow: isDark
                    ? '0 8px 25px -4px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(214, 168, 79, 0.35)'
                    : '0 8px 20px -6px rgba(84, 42, 94, 0.08), 0 0 0 1px rgba(214, 168, 79, 0.25)',
                }}
              >
                {/* Subtle top light highlight */}
                <div className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#FFF] to-transparent ${
                  isDark ? 'opacity-40' : 'opacity-80'
                }`} />

                {/* DIGIT */}
                <span className={`font-serif-luxury text-2xl sm:text-4xl md:text-5xl font-bold leading-tight tracking-tight ${
                  isDark ? 'text-[#FFFDF8] drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]' : 'text-[#29232A]'
                }`}>
                  {displayVal}
                </span>

                {/* LABEL */}
                <span className={`text-[9px] sm:text-[11px] font-bold tracking-[0.2em] mt-1 ${
                  isDark ? 'text-[#FFE58F]/85' : 'text-[#542A5E]/75'
                }`}>
                  {block.label}
                </span>

                {/* Bottom gold rim */}
                <div className={`absolute bottom-0 inset-x-2 h-[1.5px] ${
                  isDark ? 'bg-[#D6A84F]/60' : 'bg-[#D6A84F]/30'
                }`} />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
