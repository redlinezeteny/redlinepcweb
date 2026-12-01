import { useRef, useState } from 'react';

interface SpotlightHeadingProps {
  as?: 'h1' | 'h2';
  id?: string;
  text: string;
  className?: string;
  wordFocus?: boolean;
}

export function SpotlightHeading({
  as = 'h1',
  id,
  text,
  className = '',
  wordFocus = false,
}: SpotlightHeadingProps) {
  const hostRef = useRef<HTMLHeadingElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [hoveredWord, setHoveredWord] = useState<number | null>(null);
  const [isActive, setIsActive] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLHeadingElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (!isActive) setIsActive(true);

    if (wordFocus) {
      wordRefs.current.forEach((wordEl) => {
        if (!wordEl) return;
        const rect = wordEl.getBoundingClientRect();
        wordEl.style.setProperty('--hx', `${e.clientX - rect.left}px`);
        wordEl.style.setProperty('--hy', `${e.clientY - rect.top}px`);
      });
    } else if (hostRef.current) {
      const rect = hostRef.current.getBoundingClientRect();
      hostRef.current.style.setProperty('--hx', `${e.clientX - rect.left}px`);
      hostRef.current.style.setProperty('--hy', `${e.clientY - rect.top}px`);
    }
  };

  const handlePointerLeave = () => {
    setIsActive(false);
    setHoveredWord(null);
  };

  const Tag = as;

  if (wordFocus) {
    const words = text.split(' ');
    return (
      <Tag
        ref={hostRef}
        id={id}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={`relative cursor-default select-none sm:select-auto ${className}`}
      >
        {words.map((word, idx) => {
          const isHovered = hoveredWord === idx;
          const isDimmed = hoveredWord !== null && !isHovered;
          return (
            <span key={`${word}-${idx}`} className="inline">
              <span
                ref={(el) => {
                  wordRefs.current[idx] = el;
                }}
                data-active={isActive ? 'true' : 'false'}
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse') setHoveredWord(idx);
                }}
                className={`spotlight-host relative inline-block transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:transition-none ${
                  isHovered
                    ? '-translate-y-[3px] scale-[1.015] text-[var(--accent)] dark:text-[#eb7d7e]'
                    : isDimmed
                      ? 'opacity-40'
                      : 'opacity-100'
                }`}
              >
                <span>{word}</span>
                <span aria-hidden="true" className="spotlight-overlay pointer-events-none absolute inset-0">
                  {word}
                </span>
              </span>
              {idx < words.length - 1 ? ' ' : ''}
            </span>
          );
        })}
      </Tag>
    );
  }

  return (
    <Tag
      ref={hostRef}
      id={id}
      data-active={isActive ? 'true' : 'false'}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`spotlight-host relative ${className}`}
    >
      <span>{text}</span>
      <span
        aria-hidden="true"
        className="spotlight-overlay pointer-events-none absolute inset-0 [text-wrap:inherit]"
      >
        {text}
      </span>
    </Tag>
  );
}
