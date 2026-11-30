import { useEffect, useState } from 'react';
import { Monitor } from 'lucide-react';
import { BUILD_GALLERY, WORKFLOW_STEPS } from '../data/copy';
import type { ViewId } from '../types';

interface HomeViewProps {
  ready: boolean;
  t: (key: string) => string;
  onNavigate: (view: ViewId) => void;
}

export function HomeView({ ready, t, onNavigate }: HomeViewProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (paused) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || BUILD_GALLERY.length < 2) return;

    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % BUILD_GALLERY.length);
    }, 4600);

    return () => window.clearInterval(timer);
  }, [paused]);

  const currentSlide = BUILD_GALLERY[slideIdx] ?? BUILD_GALLERY[0];

  const facts = [
    { titleKey: 'home.f1Title', descKey: 'home.f1Desc' },
    { titleKey: 'home.f2Title', descKey: 'home.f2Desc' },
    { titleKey: 'home.f3Title', descKey: 'home.f3Desc' },
  ];

  return (
    <section aria-labelledby="h-home">
      <div className="mx-auto max-w-[960px] px-5 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-8 py-10 md:grid-cols-[1fr_1.12fr] md:gap-12 md:py-16 lg:py-20">
          <div
            className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              ready ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
            }`}
          >
            <h1
              id="h-home"
              className="mb-4 text-[clamp(2.45rem,5.5vw,4.15rem)] leading-[1.03] font-bold tracking-[-0.04em] text-balance text-[var(--ink)]"
            >
              {t('home.title')}
            </h1>
            <p className="mb-7 max-w-[430px] text-base leading-relaxed text-[var(--ink-2)] sm:text-[1.06rem]">
              {t('home.sub')}
            </p>
            <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full bg-[var(--accent)] px-6 py-2.5 text-[0.94rem] font-medium whitespace-nowrap text-[var(--on-accent)] transition-all duration-150 hover:bg-[var(--accent-hover)] active:scale-[0.98]"
              >
                {t('home.cta1')}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 bg-transparent px-1 py-2 text-[0.95rem] font-medium whitespace-nowrap text-[var(--accent-ink)] underline-offset-4 hover:underline"
              >
                <span>{t('home.cta2')}</span>
                <span aria-hidden="true">›</span>
              </button>
            </div>
          </div>

          <div
            role="region"
            aria-roledescription="carousel"
            aria-label={t('home.carouselAria')}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            className={`relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[var(--line)] bg-[#0f0f12] shadow-[0_24px_60px_rgba(0,0,0,0.22)] transition-all duration-700 delay-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              ready ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
            }`}
          >
            <div className="relative h-full w-full">
              {BUILD_GALLERY.map((slide, idx) => {
                const active = idx === slideIdx;
                const hasFailed = failedImages[slide.id];
                return (
                  <div
                    key={slide.id}
                    className={`absolute inset-0 transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      active ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
                    }`}
                  >
                    <div className={`h-full w-full overflow-hidden ${active ? 'animate-ken-burns' : ''}`}>
                      {hasFailed ? (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#18181c] to-[#0b0b0d] p-6 text-center text-white/75">
                          <Monitor className="h-10 w-10 text-[var(--coral)]" />
                          <span className="text-sm font-medium">{t(slide.altKey)}</span>
                        </div>
                      ) : (
                        <img
                          src={slide.src}
                          alt={t(slide.altKey)}
                          referrerPolicy="no-referrer"
                          onError={() => setFailedImages((prev) => ({ ...prev, [slide.id]: true }))}
                          className={`block h-full w-full object-cover ${slide.posClass}`}
                        />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[44%] bg-gradient-to-t from-black/85 via-black/35 to-transparent"
            />

            <div className="absolute inset-x-4 bottom-3.5 z-20 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onNavigate('work')}
                className="min-h-[36px] cursor-pointer truncate bg-transparent px-0.5 py-1.5 text-left text-[0.82rem] font-medium tracking-tight text-white/95 underline-offset-4 hover:text-white hover:underline"
              >
                {t(currentSlide.slideLabelKey)}
              </button>

              <div
                className="flex shrink-0 items-center gap-1"
                role="tablist"
                aria-label={t('home.dotsAria')}
              >
                {BUILD_GALLERY.map((slide, idx) => {
                  const selected = idx === slideIdx;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-label={`${idx + 1} / ${BUILD_GALLERY.length}`}
                      onClick={() => setSlideIdx(idx)}
                      className="grid h-8 w-6 cursor-pointer place-items-center bg-transparent p-0"
                    >
                      <span
                        className={`block h-[7px] rounded-full transition-all duration-200 ${
                          selected ? 'w-[18px] bg-white' : 'w-[7px] bg-white/40 hover:bg-white/65'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--line)] bg-[var(--bg-alt)] py-10 md:py-14">
        <div className="mx-auto grid max-w-[960px] grid-cols-1 gap-6 px-5 sm:px-6 md:grid-cols-3 md:gap-0">
          {facts.map((fact, idx) => (
            <div
              key={fact.titleKey}
              className={`${
                idx === 0
                  ? 'md:pr-6'
                  : 'border-t border-[var(--line)] pt-5 md:border-t-0 md:border-l md:px-6 md:pt-0'
              }`}
            >
              <h2 className="mb-1.5 text-[1.02rem] font-semibold tracking-tight text-[var(--ink)]">
                {t(fact.titleKey)}
              </h2>
              <p className="text-[0.9rem] leading-relaxed text-[var(--ink-2)]">{t(fact.descKey)}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-[var(--line)] bg-[var(--bg)] py-12 md:py-16">
        <div className="mx-auto max-w-[960px] px-5 sm:px-6">
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-[clamp(1.45rem,3vw,1.9rem)] font-bold tracking-[-0.025em] text-[var(--ink)]">
                {t('workflow.heading')}
              </h2>
              <p className="mt-1 text-[0.94rem] text-[var(--ink-2)]">{t('workflow.sub')}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 border-t border-[var(--line)] pt-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {WORKFLOW_STEPS.map((step) => (
              <div key={step.index} className="flex flex-col justify-between gap-3">
                <div>
                  <div className="mb-2 flex items-center justify-between gap-2 text-xs text-[var(--ink-3)]">
                    <span className="font-mono-tech font-medium">{step.index}.</span>
                    <span>{t(step.timeKey)}</span>
                  </div>
                  <h3 className="mb-1.5 text-[0.98rem] font-semibold tracking-tight text-[var(--ink)]">
                    {t(step.titleKey)}
                  </h3>
                  <p className="text-[0.88rem] leading-relaxed text-[var(--ink-2)]">
                    {t(step.descKey)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
