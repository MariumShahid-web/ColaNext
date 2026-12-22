import { useEffect, useState } from 'react';

interface SplashIntroProps {
  onComplete: () => void;
}

export function SplashIntro({ onComplete }: SplashIntroProps) {
  const [phase, setPhase] = useState<'hold' | 'wipe' | 'done'>(() => {
    if (typeof window === 'undefined') return 'done';
    if (new URLSearchParams(window.location.search).get('autostart') === '1') return 'done';
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'done';
    return 'hold';
  });

  useEffect(() => {
    if (phase === 'done') {
      onComplete();
      return;
    }

    const wipeTimer = window.setTimeout(() => {
      setPhase('wipe');
    }, 650);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
    }, 1720);

    return () => {
      window.clearTimeout(wipeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [phase, onComplete]);

  if (phase === 'done') return null;

  return (
    <div
      role="presentation"
      onClick={() => setPhase('done')}
      aria-label="ColaNext intro animation — click to skip"
      className="fixed inset-0 z-[100] cursor-pointer select-none overflow-hidden"
    >
      {/* Signature thick crimson zigzag brushstroke wipe covering the entire viewport */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full block"
        aria-hidden="true"
      >
        <path
          d="M -250 180 L 220 -180 L -180 700 L 760 -200 L 140 1080 L 1280 -140 L 660 1120 L 1720 120 L 1240 1100 L 1780 680"
          fill="none"
          stroke="#C4061C"
          strokeWidth="520"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={phase === 'wipe' ? 'animate-zigzag-wipe' : ''}
        />
      </svg>

      {/* Centered Official Logo & Cream Wordmark */}
      <div className="pointer-events-none fixed inset-0 flex flex-col items-center justify-center gap-4">
        <img
          src="/assets/colanext/logo.png"
          alt="ColaNext"
          className={`w-36 md:w-44 h-auto object-contain drop-shadow-2xl ${
            phase === 'wipe' ? 'animate-splash-wordmark' : ''
          }`}
        />
        <div
          className={`font-display font-black text-[#FFF3E8] tracking-[-0.03em] text-[clamp(2.4rem,6vw,4.5rem)] leading-none flex items-start ${
            phase === 'wipe' ? 'animate-splash-wordmark' : ''
          }`}
        >
          <span>ColaNext</span>
          <sup className="text-[0.26em] font-sans font-bold mt-2 ml-1 opacity-90">®</sup>
        </div>
      </div>
    </div>
  );
}
