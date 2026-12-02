import { LEGAL_SECTIONS, PRIVACY_SECTIONS } from '../data/copy';
import type { ViewId } from '../types';
import { ScrollReveal } from './ScrollReveal';
import { SpotlightHeading } from './SpotlightHeading';

interface PolicyViewProps {
  variant: 'privacy' | 'legal';
  t: (key: string) => string;
  onNavigate: (view: ViewId) => void;
}

export function PolicyView({ variant, t, onNavigate }: PolicyViewProps) {
  const isPrivacy = variant === 'privacy';
  const sections = isPrivacy ? PRIVACY_SECTIONS : LEGAL_SECTIONS;
  const headingId = isPrivacy ? 'h-privacy' : 'h-legal';

  return (
    <section aria-labelledby={headingId} className="mx-auto max-w-[960px] px-4 sm:px-6">
      <div className="pt-7 pb-6 md:pt-16 md:pb-10">
        <SpotlightHeading
          as="h1"
          id={headingId}
          text={t(isPrivacy ? 'privacy.title' : 'legal.title')}
          className="mb-2.5 text-[clamp(2rem,8vw,3.15rem)] font-bold tracking-[-0.035em] text-balance text-[var(--ink)]"
        />
        <p className="max-w-[560px] text-[0.98rem] leading-relaxed text-[var(--ink-2)] sm:text-[1.08rem]">
          {t(isPrivacy ? 'privacy.sub' : 'legal.sub')}
        </p>
      </div>

      <div className="border-t border-[var(--line)] pb-10 sm:pb-14">
        {sections.map((sec, idx) => (
          <ScrollReveal
            key={sec.index}
            delay={idx * 0.04}
            className="grid grid-cols-1 gap-2 border-b border-[var(--line)] py-6 md:grid-cols-[260px_1fr] md:gap-8 md:py-7"
          >
            <div className="flex items-baseline gap-2.5">
              <span className="font-mono-tech text-xs font-medium text-[var(--ink-3)]">
                {sec.index}.
              </span>
              <h2 className="text-[1.02rem] font-semibold tracking-tight text-[var(--ink)]">
                {t(sec.titleKey)}
              </h2>
            </div>
            <p className="text-[0.94rem] leading-relaxed text-[var(--ink-2)] sm:text-[0.96rem]">
              {t(sec.bodyKey)}
            </p>
          </ScrollReveal>
        ))}

        <div className="mt-6 flex flex-wrap items-center gap-5">
          <button
            type="button"
            onClick={() => onNavigate(isPrivacy ? 'contact' : 'services')}
            className="group inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 bg-transparent px-0.5 py-2 text-[0.95rem] font-medium whitespace-nowrap text-[var(--accent-ink)] underline-offset-4 hover:underline"
          >
            <span>{t(isPrivacy ? 'privacy.backContact' : 'legal.backServices')}</span>
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[3px]"
            >
              ›
            </span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate(isPrivacy ? 'legal' : 'privacy')}
            className="inline-flex min-h-[44px] cursor-pointer items-center bg-transparent px-0.5 py-2 text-[0.92rem] font-medium whitespace-nowrap text-[var(--ink-2)] underline-offset-4 hover:text-[var(--ink)] hover:underline"
          >
            {t(isPrivacy ? 'nav.legal' : 'nav.privacy')}
          </button>
        </div>
      </div>
    </section>
  );
}
