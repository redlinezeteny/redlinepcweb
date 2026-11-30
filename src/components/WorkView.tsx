import { useState } from 'react';
import { ChevronLeft, ChevronRight, Monitor, ZoomIn } from 'lucide-react';
import { BEFORE_AFTER_PHOTOS, BUDGET_TIERS, BUILD_GALLERY } from '../data/copy';
import type { BudgetTierId, BuildPhoto } from '../types';

interface WorkViewProps {
  t: (key: string) => string;
  onOrderBuild: (budgetTier: BudgetTierId) => void;
  onZoomPhoto: (photo: BuildPhoto) => void;
}

export function WorkView({ t, onOrderBuild, onZoomPhoto }: WorkViewProps) {
  const [buildIdx, setBuildIdx] = useState(0);
  const [budgetId, setBudgetId] = useState<BudgetTierId>('400-650');
  const [split, setSplit] = useState(50);
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});

  const activePhoto = BUILD_GALLERY[buildIdx] ?? BUILD_GALLERY[0];
  const activeTier = BUDGET_TIERS.find((tier) => tier.id === budgetId) ?? BUDGET_TIERS[1];

  const specs = [
    { key: 'work.k1', value: 'Noctua NH-D15 chromax.black' },
    { key: 'work.k2', value: 'ASUS TUF Radeon RX 9070 XT' },
    { key: 'work.k3', value: 'MSI MAG X870E Tomahawk' },
    { key: 'work.k4', value: 'Seasonic Focus GX-1000' },
  ];

  const markFailed = (src: string) => {
    setFailedSrcs((prev) => ({ ...prev, [src]: true }));
  };

  return (
    <section aria-labelledby="h-work">
      <div className="mx-auto max-w-[960px] px-5 sm:px-6">
        <div className="pt-10 pb-8 md:pt-16 md:pb-10">
          <h1
            id="h-work"
            className="mb-2.5 text-[clamp(2.1rem,5vw,3.15rem)] font-bold tracking-[-0.035em] text-balance text-[var(--ink)]"
          >
            {t('work.title')}
          </h1>
          <p className="max-w-[520px] text-base text-[var(--ink-2)] sm:text-[1.08rem]">
            {t('work.sub')}
          </p>
        </div>

        <div className="mb-16 grid grid-cols-1 items-start gap-8 md:grid-cols-[0.9fr_1.1fr] md:gap-11">
          <div className="flex flex-col items-center gap-3.5">
            <button
              type="button"
              onClick={() => onZoomPhoto(activePhoto)}
              aria-label={t('work.zoomAria')}
              className="group relative block w-full max-w-[390px] cursor-zoom-in overflow-hidden rounded-2xl border border-[var(--line)] bg-[#141416] p-0"
            >
              {failedSrcs[activePhoto.src] ? (
                <div className="flex aspect-[3/4] w-full flex-col items-center justify-center gap-3 bg-[#141416] p-6 text-center text-white/75">
                  <Monitor className="h-10 w-10 text-[var(--coral)]" />
                  <span className="text-sm">{t(activePhoto.altKey)}</span>
                </div>
              ) : (
                <img
                  src={activePhoto.src}
                  alt={t(activePhoto.altKey)}
                  referrerPolicy="no-referrer"
                  onError={() => markFailed(activePhoto.src)}
                  className="block aspect-[3/4] w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                />
              )}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3 bottom-3 grid h-9 w-9 place-items-center rounded-lg bg-black/70 text-white opacity-90 backdrop-blur-sm transition-opacity group-hover:opacity-100"
              >
                <ZoomIn className="h-4 w-4" />
              </span>
            </button>

            <div
              className="inline-flex flex-wrap justify-center gap-1 rounded-full border border-[var(--line)] bg-[var(--bg-alt)] p-1"
              role="tablist"
              aria-label={t('work.viewTabAria')}
            >
              {BUILD_GALLERY.map((photo, idx) => {
                const selected = idx === buildIdx;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setBuildIdx(idx)}
                    className={`min-h-[34px] cursor-pointer rounded-full px-3.5 py-1.5 text-[0.82rem] font-medium whitespace-nowrap transition-all duration-150 ${
                      selected
                        ? 'bg-[var(--ink)] text-[var(--bg)]'
                        : 'bg-transparent text-[var(--ink-2)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {t(photo.tabLabelKey)}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="mb-3 text-[clamp(1.6rem,3.2vw,2.2rem)] font-bold tracking-[-0.03em] text-balance text-[var(--ink)]">
              {t('work.bTitle')}
            </h2>
            <p className="mb-6 max-w-[460px] text-base leading-relaxed text-[var(--ink-2)]">
              {t('work.bDesc')}
            </p>
            <ul className="mb-7 max-w-[440px] border-t border-[var(--line)] p-0">
              {specs.map((spec) => (
                <li
                  key={spec.key}
                  className="flex items-center justify-between gap-4 border-b border-[var(--line)] py-3 text-[0.9rem] text-[var(--ink-2)]"
                >
                  <span>{t(spec.key)}</span>
                  <strong className="text-right font-medium text-[var(--ink)]">{spec.value}</strong>
                </li>
              ))}
            </ul>

            <div className="mb-6 max-w-[440px] rounded-2xl border border-[var(--line)] bg-[var(--bg-alt)] p-4 sm:p-5">
              <div className="mb-2.5 text-xs font-semibold tracking-wider text-[var(--ink-3)] uppercase">
                {t('budget.label')}
              </div>
              <div
                role="radiogroup"
                aria-label={t('budget.label')}
                className="mb-3 grid grid-cols-3 gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--bg)] p-1"
              >
                {BUDGET_TIERS.map((tier) => {
                  const selected = tier.id === budgetId;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setBudgetId(tier.id)}
                      className={`font-mono-tech min-h-[38px] cursor-pointer rounded-lg px-2 py-1.5 text-xs font-medium whitespace-nowrap transition-all duration-150 sm:text-[0.82rem] ${
                        selected
                          ? 'bg-[var(--ink)] text-[var(--bg)]'
                          : 'bg-transparent text-[var(--ink-2)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {t(tier.labelKey)}
                    </button>
                  );
                })}
              </div>
              <p className="text-[0.88rem] leading-relaxed text-[var(--ink-2)]">
                {t(activeTier.descKey)}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOrderBuild(budgetId)}
              className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-full bg-[var(--accent)] px-6 py-2.5 text-[0.94rem] font-medium whitespace-nowrap text-[var(--on-accent)] transition-all duration-150 hover:bg-[var(--accent-hover)] active:scale-[0.98] sm:w-auto"
            >
              {t('work.bCta')}
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--line)] bg-[var(--bg-alt)] py-14 md:py-20">
        <div className="mx-auto max-w-[960px] px-5 sm:px-6">
          <div className="mx-auto mb-8 max-w-[480px] text-center">
            <h2 className="mb-2 text-[clamp(1.55rem,3vw,2rem)] font-bold tracking-[-0.025em] text-[var(--ink)]">
              {t('work.baH')}
            </h2>
            <p className="text-[0.96rem] leading-relaxed text-[var(--ink-2)]">{t('work.baSub')}</p>
          </div>

          <div className="relative mx-auto aspect-[3/4] w-full max-w-[500px] overflow-hidden rounded-2xl border border-[var(--line)] bg-[#1c1c1e] shadow-[0_18px_48px_rgba(0,0,0,0.14)] select-none">
            <span className="pointer-events-none absolute top-3.5 left-3.5 z-20 rounded-md bg-black/75 px-2.5 py-1 text-xs font-semibold tracking-wider text-white uppercase backdrop-blur-sm">
              {t('work.before')}
            </span>
            <span className="pointer-events-none absolute top-3.5 right-3.5 z-20 rounded-md bg-black/75 px-2.5 py-1 text-xs font-semibold tracking-wider text-white uppercase backdrop-blur-sm">
              {t('work.after')}
            </span>

            <div className="absolute inset-0">
              {failedSrcs[BEFORE_AFTER_PHOTOS.after] ? (
                <div className="flex h-full w-full items-center justify-center bg-[#1c1c1e] text-sm text-white/70">
                  {t('work.cleanAlt')}
                </div>
              ) : (
                <img
                  src={BEFORE_AFTER_PHOTOS.after}
                  alt={t('work.cleanAlt')}
                  referrerPolicy="no-referrer"
                  onError={() => markFailed(BEFORE_AFTER_PHOTOS.after)}
                  className="block h-full w-full object-cover object-center"
                />
              )}
            </div>

            <div
              className="absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
            >
              {failedSrcs[BEFORE_AFTER_PHOTOS.before] ? (
                <div className="flex h-full w-full items-center justify-center bg-[#141416] text-sm text-white/70">
                  {t('work.dirtyAlt')}
                </div>
              ) : (
                <img
                  src={BEFORE_AFTER_PHOTOS.before}
                  alt={t('work.dirtyAlt')}
                  referrerPolicy="no-referrer"
                  onError={() => markFailed(BEFORE_AFTER_PHOTOS.before)}
                  className="block h-full w-full object-cover object-center"
                />
              )}
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 z-20 w-[2px] -translate-x-1/2 bg-white shadow-[0_0_8px_rgba(0,0,0,0.35)]"
              style={{ left: `${split}%` }}
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 z-30 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[#1d1d1f] shadow-[0_3px_14px_rgba(0,0,0,0.32)]"
              style={{ left: `${split}%` }}
            >
              <div className="flex items-center -space-x-1">
                <ChevronLeft className="h-4 w-4 stroke-[2.4]" />
                <ChevronRight className="h-4 w-4 stroke-[2.4]" />
              </div>
            </div>

            <input
              type="range"
              min={4}
              max={96}
              value={split}
              onChange={(e) => setSplit(Number(e.target.value))}
              aria-label={t('work.sliderAria')}
              className="absolute inset-0 z-40 m-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
            />
          </div>

          <div className="mx-auto mt-8 max-w-[500px] border-t border-[var(--line)] pt-5 text-center sm:text-left">
            <h3 className="mb-1.5 text-base font-semibold text-[var(--ink)]">
              {t('work.coolingTitle')}
            </h3>
            <p className="text-[0.9rem] leading-relaxed text-[var(--ink-2)]">
              {t('work.coolingBody')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
