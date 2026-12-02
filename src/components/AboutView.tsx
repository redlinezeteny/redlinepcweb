import { useState } from 'react';
import { Monitor } from 'lucide-react';
import { ABOUT_VALUES, TEAM_MEMBERS } from '../data/copy';
import type { ViewId } from '../types';
import { MagneticButton } from './MagneticButton';
import { ScrollReveal } from './ScrollReveal';
import { SpotlightHeading } from './SpotlightHeading';

interface AboutViewProps {
  t: (key: string) => string;
  onNavigate: (view: ViewId) => void;
}

const ABOUT_WORKSHOP_IMG = '/assets/aistudio/build-3_cfb17a5c.jpg';

export function AboutView({ t, onNavigate }: AboutViewProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section aria-labelledby="h-about">
      <div className="mx-auto max-w-[960px] px-4 sm:px-6">
        <div className="pt-7 pb-6 md:pt-16 md:pb-10">
          <SpotlightHeading
            as="h1"
            id="h-about"
            text={t('about.title')}
            className="mb-2.5 text-[clamp(2rem,8vw,3.15rem)] font-bold tracking-[-0.035em] text-balance text-[var(--ink)]"
          />
          <p className="max-w-[560px] text-[0.98rem] leading-relaxed text-[var(--ink-2)] sm:text-[1.08rem]">
            {t('about.sub')}
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-7 pb-12 sm:gap-10 md:grid-cols-[1.08fr_0.92fr] md:pb-14">
          <div className="flex flex-col justify-center space-y-4">
            <h2 className="text-[clamp(1.35rem,3vw,1.75rem)] font-bold tracking-[-0.025em] text-[var(--ink)]">
              {t('about.storyH')}
            </h2>
            <p className="text-[0.95rem] leading-relaxed text-[var(--ink-2)] sm:text-base">
              {t('about.storyP1')}
            </p>
            <p className="text-[0.95rem] leading-relaxed text-[var(--ink-2)] sm:text-base">
              {t('about.storyP2')}
            </p>
            <div className="flex flex-col items-stretch gap-2.5 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
              <MagneticButton
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-full bg-[var(--accent)] px-6 py-2.5 text-[0.95rem] font-medium whitespace-nowrap text-[var(--on-accent)] transition-colors duration-150 hover:bg-[var(--accent-hover)] active:scale-[0.98] sm:min-h-[44px] sm:text-[0.94rem]"
              >
                {t('about.ctaContact')}
              </MagneticButton>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="group inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 bg-transparent px-1 py-2 text-[0.95rem] font-medium whitespace-nowrap text-[var(--accent-ink)] underline-offset-4 hover:underline"
              >
                <span>{t('about.ctaServices')}</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[3px]"
                >
                  ›
                </span>
              </button>
            </div>
          </div>

          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[var(--line)] bg-[#141416] md:aspect-auto md:min-h-[300px]">
            {imgFailed ? (
              <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#141416] p-6 text-center text-white/75">
                <Monitor className="h-10 w-10 text-[var(--coral)]" />
                <span className="text-sm">{t('about.photoAlt')}</span>
              </div>
            ) : (
              <img
                src={ABOUT_WORKSHOP_IMG}
                alt={t('about.photoAlt')}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="block h-full w-full object-cover object-center"
              />
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--line)] bg-[var(--bg-alt)] py-10 md:py-14">
        <div className="mx-auto grid max-w-[960px] grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-2 md:gap-0">
          <div className="md:pr-8">
            <h2 className="mb-2 text-lg font-semibold tracking-tight text-[var(--ink)]">
              {t('about.missionH')}
            </h2>
            <p className="text-[0.94rem] leading-relaxed text-[var(--ink-2)]">
              {t('about.missionP')}
            </p>
          </div>
          <div className="border-t border-[var(--line)] pt-6 md:border-t-0 md:border-l md:pt-0 md:pl-8">
            <h2 className="mb-2 text-lg font-semibold tracking-tight text-[var(--ink)]">
              {t('about.visionH')}
            </h2>
            <p className="text-[0.94rem] leading-relaxed text-[var(--ink-2)]">
              {t('about.visionP')}
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--line)] bg-[var(--bg)] py-10 md:py-16">
        <div className="mx-auto max-w-[960px] px-4 sm:px-6">
          <SpotlightHeading
            as="h2"
            text={t('about.valuesH')}
            className="mb-6 text-[clamp(1.45rem,3vw,1.9rem)] font-bold tracking-[-0.025em] text-[var(--ink)] sm:mb-8"
          />

          <div className="grid grid-cols-1 gap-5 border-t border-[var(--line)] pt-5 sm:grid-cols-2 sm:gap-6 sm:pt-6 lg:grid-cols-4">
            {ABOUT_VALUES.map((val, idx) => (
              <ScrollReveal
                key={val.index}
                delay={idx * 0.05}
                className="border-b border-[var(--line)] pb-5 last:border-b-0 last:pb-0 sm:border-b-0 sm:pb-0"
              >
                <div className="font-mono-tech mb-2 text-xs font-medium text-[var(--ink-3)]">
                  {val.index}.
                </div>
                <h3 className="mb-1.5 text-[0.98rem] font-semibold tracking-tight text-[var(--ink)]">
                  {t(val.titleKey)}
                </h3>
                <p className="text-[0.88rem] leading-relaxed text-[var(--ink-2)]">
                  {t(val.descKey)}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--line)] bg-[var(--bg-alt)] py-10 md:py-16">
        <div className="mx-auto max-w-[960px] px-4 sm:px-6">
          <div className="mb-6 sm:mb-8">
            <SpotlightHeading
              as="h2"
              text={t('about.teamH')}
              className="text-[clamp(1.45rem,3vw,1.9rem)] font-bold tracking-[-0.025em] text-[var(--ink)]"
            />
            <p className="mt-1 text-[0.94rem] text-[var(--ink-2)]">{t('about.teamSub')}</p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
            {TEAM_MEMBERS.map((member, idx) => (
              <ScrollReveal
                key={member.id}
                delay={idx * 0.06}
                className="flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-5 sm:p-6"
              >
                <div>
                  <h3 className="text-[1.06rem] font-semibold tracking-tight text-[var(--ink)]">
                    {member.name}
                  </h3>
                  <div className="mt-1 text-[0.84rem] font-medium text-[var(--accent-ink)]">
                    {t(member.roleKey)}
                  </div>
                  <p className="mt-3 text-[0.9rem] leading-relaxed text-[var(--ink-2)]">
                    {t(member.bioKey)}
                  </p>
                </div>
                <div className="mt-4 border-t border-[var(--line)] pt-3 text-xs text-[var(--ink-3)]">
                  {t(member.specialtyKey)}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
