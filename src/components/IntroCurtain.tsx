import { useEffect, useState } from 'react';

interface IntroCurtainProps {
  tagline: string;
  onReady: () => void;
}

export function IntroCurtain({ tagline, onReady }: IntroCurtainProps) {
  const [phase, setPhase] = useState<'visible' | 'leaving' | 'gone'>(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return 'gone';
    }
    return 'visible';
  });

  useEffect(() => {
    if (phase === 'gone') {
      onReady();
      return;
    }

    const leaveTimer = window.setTimeout(() => {
      setPhase('leaving');
      onReady();
    }, 950);

    const goneTimer = window.setTimeout(() => {
      setPhase('gone');
    }, 1450);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(goneTimer);
    };
  }, [onReady, phase]);

  if (phase === 'gone') return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[500] grid h-dvh place-items-center bg-[var(--bg)] p-6 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        phase === 'leaving' ? 'pointer-events-none -translate-y-2.5 opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="animate-intro-pop grid h-14 w-14 place-items-center rounded-full bg-[var(--coral)]">
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
            <rect x="4" y="6" width="24" height="16" rx="2.5" stroke="#FFFFFF" strokeWidth="2.4" />
            <line x1="4" y1="18.5" x2="28" y2="18.5" stroke="#FFFFFF" strokeWidth="1.8" />
            <circle cx="24" cy="20.2" r="1" fill="#FFFFFF" />
            <line x1="16" y1="22" x2="16" y2="26" stroke="#FFFFFF" strokeWidth="2.4" />
            <line x1="10" y1="26" x2="22" y2="26" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        </div>
        <div className="animate-intro-rise text-2xl font-bold tracking-tight text-[var(--ink)]">
          RedlinePC
        </div>
        <div className="relative h-[2px] w-28 overflow-hidden rounded-full bg-[var(--line)]">
          <div className="animate-intro-sweep absolute inset-0 bg-[var(--coral)]" />
        </div>
        <div className="animate-intro-rise-sub text-xs tracking-wider text-[var(--ink-3)]">
          {tagline}
        </div>
      </div>
    </div>
  );
}
