import { useState } from 'react';
import { Check, ChevronDown, Monitor } from 'lucide-react';
import { FAQ_ITEMS, SERVICE_CATEGORIES, SERVICE_HIGHLIGHTS } from '../data/copy';
import type { CalculatorSelection, ServiceCode } from '../types';
import { MagneticButton } from './MagneticButton';
import { ScrollReveal } from './ScrollReveal';
import { SpotlightHeading } from './SpotlightHeading';

interface ServicesViewProps {
  t: (key: string) => string;
  onSelectService: (service: ServiceCode) => void;
  onRequestPackage: (primaryService: ServiceCode, summaryText: string) => void;
}

const INITIAL_CALC: CalculatorSelection = {
  cleaning: false,
  repaste: false,
  upgradeCount: 0,
  windows: false,
  maintenance: false,
  diagnostics: false,
};

function formatHuf(amount: number): string {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} Ft`;
}

export function ServicesView({ t, onSelectService, onRequestPackage }: ServicesViewProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);
  const [calc, setCalc] = useState<CalculatorSelection>(INITIAL_CALC);
  const [failedVisuals, setFailedVisuals] = useState<Record<string, boolean>>({});

  const upgradePrices: Record<0 | 1 | 2 | 3, number> = {
    0: 0,
    1: 3000,
    2: 4000,
    3: 5000,
  };

  const total =
    (calc.cleaning ? 3000 : 0) +
    (calc.repaste ? 4000 : 0) +
    upgradePrices[calc.upgradeCount] +
    (calc.windows ? 4000 : 0) +
    (calc.maintenance ? 2000 : 0) +
    (calc.diagnostics ? 2000 : 0);

  const selectedLabels: string[] = [];
  if (calc.cleaning) selectedLabels.push(`${t('services.s1T')} (3 000 Ft)`);
  if (calc.repaste) selectedLabels.push(`${t('services.s2T')} (4 000 Ft)`);
  if (calc.upgradeCount === 1) selectedLabels.push(`${t('services.u1T')} (3 000 Ft)`);
  if (calc.upgradeCount === 2) selectedLabels.push(`${t('services.u2T')} (4 000 Ft)`);
  if (calc.upgradeCount === 3) selectedLabels.push(`${t('services.u3T')} (max. 5 000 Ft)`);
  if (calc.windows) selectedLabels.push(`${t('services.w1T')} (4 000 Ft)`);
  if (calc.maintenance) selectedLabels.push(`${t('services.m1T')} (2 000 Ft)`);
  if (calc.diagnostics) selectedLabels.push(`${t('services.d1T')} (2 000 Ft)`);

  const hasSelection = selectedLabels.length > 0;

  const toggleItem = (key: keyof Omit<CalculatorSelection, 'upgradeCount'>) => {
    setCalc((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleRequestCalculator = () => {
    if (!hasSelection) return;
    let primary: ServiceCode = 'cleaning';
    if (calc.upgradeCount > 0) primary = 'upgrade';
    else if (calc.repaste) primary = 'repaste';
    else if (calc.windows) primary = 'windows';
    else if (calc.cleaning) primary = 'cleaning';
    else if (calc.maintenance) primary = 'maintenance';
    else if (calc.diagnostics) primary = 'diagnostics';

    const lines = [
      t('calc.prefillHeader'),
      ...selectedLabels.map((item) => `- ${item}`),
      `${t('calc.prefillTotal')} ${formatHuf(total)}`,
    ];
    onRequestPackage(primary, `${lines.join('\n')}\n`);
  };

  const toggleRows: {
    key: keyof Omit<CalculatorSelection, 'upgradeCount'>;
    labelKey: string;
    price: string;
  }[] = [
    { key: 'cleaning', labelKey: 'services.s1T', price: '3 000 Ft' },
    { key: 'repaste', labelKey: 'services.s2T', price: '4 000 Ft' },
    { key: 'windows', labelKey: 'services.w1T', price: '4 000 Ft' },
    { key: 'maintenance', labelKey: 'services.m1T', price: '2 000 Ft' },
    { key: 'diagnostics', labelKey: 'services.d1T', price: '2 000 Ft' },
  ];

  const upgradeOptions: { count: 0 | 1 | 2 | 3; labelKey: string; price?: string }[] = [
    { count: 0, labelKey: 'calc.upg0' },
    { count: 1, labelKey: 'calc.upg1', price: '3 000 Ft' },
    { count: 2, labelKey: 'calc.upg2', price: '4 000 Ft' },
    { count: 3, labelKey: 'calc.upg3', price: '5 000 Ft' },
  ];

  return (
    <section aria-labelledby="h-services" className="mx-auto max-w-[960px] px-4 sm:px-6">
      <div className="pt-7 pb-6 md:pt-16 md:pb-10">
        <SpotlightHeading
          as="h1"
          id="h-services"
          text={t('services.title')}
          className="mb-2.5 text-[clamp(2rem,8vw,3.15rem)] font-bold tracking-[-0.035em] text-balance text-[var(--ink)]"
        />
        <p className="max-w-[520px] text-[0.98rem] text-[var(--ink-2)] sm:text-[1.08rem]">
          {t('services.sub')}
        </p>
      </div>

      <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3 md:mb-12 md:gap-5">
        {SERVICE_HIGHLIGHTS.map((card) => (
          <div
            key={card.id}
            className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg-alt)]"
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#141416]">
              {failedVisuals[card.id] ? (
                <div className="flex h-full w-full items-center justify-center bg-[#141416] text-white/75">
                  <Monitor className="h-8 w-8 text-[var(--coral)]" />
                </div>
              ) : (
                <img
                  src={card.src}
                  alt={t(card.altKey)}
                  referrerPolicy="no-referrer"
                  onError={() => setFailedVisuals((prev) => ({ ...prev, [card.id]: true }))}
                  className="block h-full w-full object-cover object-center"
                />
              )}
            </div>
            <div className="flex flex-1 flex-col justify-between gap-3 p-4">
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="text-[0.98rem] font-semibold tracking-tight text-[var(--ink)]">
                    {t(card.titleKey)}
                  </h2>
                  <span className="font-mono-tech shrink-0 text-xs font-medium whitespace-nowrap text-[var(--accent-ink)]">
                    {t(card.priceKey)}
                  </span>
                </div>
                <p className="mt-1.5 text-[0.86rem] leading-relaxed text-[var(--ink-2)]">
                  {t(card.descKey)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectService(card.code)}
                className="group inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 self-start bg-transparent px-0.5 py-1 text-[0.88rem] font-medium whitespace-nowrap text-[var(--accent-ink)] underline-offset-4 hover:underline"
              >
                <span>{t('services.pick')}</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[3px]"
                >
                  ›
                </span>
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-9 pb-10 sm:space-y-10 sm:pb-12">
        {SERVICE_CATEGORIES.map((category, catIdx) => (
          <ScrollReveal key={category.id} delay={catIdx * 0.05}>
            <div className="mb-3 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono-tech text-xs font-medium text-[var(--ink-3)]">
                  {category.index}.
                </span>
                <h2 className="text-lg font-semibold tracking-tight text-[var(--ink)]">
                  {t(category.titleKey)}
                </h2>
              </div>
              {category.subtitleKey && (
                <p className="text-[0.86rem] text-[var(--ink-3)]">{t(category.subtitleKey)}</p>
              )}
            </div>

            <div className="border-t border-[var(--line)]">
              {category.rows.map((row) => (
                <div
                  key={row.id}
                  className="grid grid-cols-[1fr_auto] items-baseline gap-x-3 gap-y-1.5 border-b border-[var(--line)] py-4 md:grid-cols-[240px_1fr_auto_auto] md:items-center md:gap-5 md:py-4.5"
                >
                  <h3 className="text-[0.98rem] font-semibold tracking-tight text-[var(--ink)] md:col-start-1 md:row-start-1">
                    {t(row.titleKey)}
                  </h3>
                  <div className="font-mono-tech justify-self-end text-[0.92rem] font-semibold whitespace-nowrap text-[var(--ink)] md:col-start-3 md:row-start-1 md:text-right md:text-[0.94rem] md:font-medium">
                    {t(row.priceKey)}
                  </div>
                  <div className="col-span-2 space-y-1 md:col-span-1 md:col-start-2 md:row-start-1">
                    <p className="text-[0.9rem] leading-relaxed text-[var(--ink-2)] sm:text-[0.92rem]">
                      {t(row.descKey)}
                    </p>
                    {row.noteKey && (
                      <p className="text-[0.82rem] leading-relaxed text-[var(--ink-3)]">
                        {t(row.noteKey)}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectService(row.code)}
                    className="group col-span-2 inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 justify-self-start bg-transparent px-0.5 py-2 text-[0.92rem] font-medium whitespace-nowrap text-[var(--accent-ink)] underline-offset-4 hover:underline md:col-span-1 md:col-start-4 md:row-start-1 md:justify-self-end"
                  >
                    <span>{t('services.pick')}</span>
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[3px]"
                    >
                      ›
                    </span>
                  </button>
                </div>
              ))}
            </div>

            {category.footerNoteKey && (
              <p className="mt-2.5 text-[0.86rem] text-[var(--ink-2)]">
                {t(category.footerNoteKey)}
              </p>
            )}
          </ScrollReveal>
        ))}
      </div>

      {/* Combined Price Calculator */}
      <ScrollReveal className="mb-10 rounded-2xl border border-[var(--line)] bg-[var(--bg-alt)] p-4 sm:mb-12 sm:p-6 md:p-8">
        <div className="mb-5 flex flex-col justify-between gap-2 border-b border-[var(--line)] pb-4 sm:mb-6 sm:flex-row sm:items-end">
          <div>
            <SpotlightHeading
              as="h2"
              text={t('calc.title')}
              className="text-xl font-bold tracking-tight text-[var(--ink)]"
            />
            <p className="mt-1 text-[0.9rem] text-[var(--ink-2)]">{t('calc.sub')}</p>
          </div>
          {hasSelection && (
            <button
              type="button"
              onClick={() => setCalc(INITIAL_CALC)}
              className="-ml-2 inline-flex min-h-[44px] cursor-pointer items-center self-start bg-transparent px-2 text-xs font-medium text-[var(--ink-3)] underline-offset-4 hover:text-[var(--ink)] hover:underline sm:ml-0 sm:self-auto"
            >
              {t('calc.reset')}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 items-start gap-6 sm:gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {toggleRows.map((item) => {
                const checked = calc[item.key];
                return (
                  <button
                    key={item.key}
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    onClick={() => toggleItem(item.key)}
                    className={`flex min-h-[54px] cursor-pointer items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all duration-150 active:scale-[0.99] ${
                      checked
                        ? 'border-[var(--accent)] bg-[var(--bg)] text-[var(--ink)]'
                        : 'border-[var(--line)] bg-[var(--bg)] text-[var(--ink-2)] hover:border-[var(--line-strong)] hover:text-[var(--ink)]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 text-[0.88rem] font-medium">
                      <span
                        aria-hidden="true"
                        className={`grid h-4 w-4 shrink-0 place-items-center rounded border transition-colors ${
                          checked
                            ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                            : 'border-[var(--line-strong)] bg-transparent'
                        }`}
                      >
                        {checked && <Check className="h-3 w-3 stroke-[2.5]" />}
                      </span>
                      <span>{t(item.labelKey)}</span>
                    </span>
                    <span className="font-mono-tech shrink-0 text-xs font-medium text-[var(--ink-3)]">
                      {item.price}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="pt-1">
              <div className="mb-2 text-xs font-semibold tracking-wider text-[var(--ink-3)] uppercase">
                {t('calc.upgradeLabel')}
              </div>
              <div
                role="radiogroup"
                aria-label={t('calc.upgradeLabel')}
                className="grid grid-cols-2 gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--bg)] p-1 sm:grid-cols-4"
              >
                {upgradeOptions.map((opt) => {
                  const active = calc.upgradeCount === opt.count;
                  return (
                    <button
                      key={opt.count}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setCalc((prev) => ({ ...prev, upgradeCount: opt.count }))}
                      className={`min-h-[48px] cursor-pointer rounded-lg px-2 py-1.5 text-center text-xs font-medium transition-all duration-150 active:scale-[0.98] sm:min-h-[44px] ${
                        active
                          ? 'bg-[var(--ink)] text-[var(--bg)]'
                          : 'bg-transparent text-[var(--ink-2)] hover:text-[var(--ink)]'
                      }`}
                    >
                      <span className="block">{t(opt.labelKey)}</span>
                      {opt.price && (
                        <span className="font-mono-tech block text-[0.7rem] opacity-80">
                          {opt.price}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4 sm:p-5">
            <div>
              <div className="mb-3 flex items-baseline justify-between gap-4 border-b border-[var(--line)] pb-3">
                <span className="text-sm font-medium text-[var(--ink-2)]">
                  {t('calc.totalLabel')}
                </span>
                <span className="font-mono-tech text-2xl font-bold tracking-tight text-[var(--ink)]">
                  {formatHuf(total)}
                </span>
              </div>

              {hasSelection ? (
                <ul className="mb-4 space-y-1.5 p-0 text-[0.86rem] text-[var(--ink-2)]">
                  {selectedLabels.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-[var(--accent-ink)]">
                        ·
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mb-4 text-[0.88rem] text-[var(--ink-3)]">{t('calc.empty')}</p>
              )}

              {calc.upgradeCount > 0 && calc.cleaning && (
                <p className="mb-3 text-[0.8rem] leading-relaxed text-[var(--accent-ink)]">
                  {t('calc.discountNote')}
                </p>
              )}

              {calc.diagnostics && (
                <p className="mb-3 text-[0.8rem] leading-relaxed text-[var(--ink-3)]">
                  {t('calc.diagNote')}
                </p>
              )}
            </div>

            <MagneticButton
              type="button"
              disabled={!hasSelection}
              onClick={handleRequestCalculator}
              className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-full bg-[var(--accent)] px-5 py-2.5 text-[0.94rem] font-medium whitespace-nowrap text-[var(--on-accent)] transition-colors duration-150 hover:bg-[var(--accent-hover)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45 sm:min-h-[44px] sm:text-[0.92rem]"
            >
              {t('calc.cta')}
            </MagneticButton>
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal className="mb-12 grid grid-cols-1 gap-6 rounded-2xl border border-[var(--line)] bg-[var(--bg-alt)] p-5 sm:mb-14 sm:p-8 md:grid-cols-2 md:gap-8">
        <div>
          <h3 className="mb-2 text-xs font-semibold tracking-wider text-[var(--ink-3)] uppercase">
            {t('services.okH')}
          </h3>
          <p className="text-[0.92rem] leading-relaxed text-[var(--ink-2)] sm:text-[0.94rem]">
            {t('services.okP')}
          </p>
        </div>
        <div>
          <h3 className="mb-2 text-xs font-semibold tracking-wider text-[var(--ink-3)] uppercase">
            {t('services.noH')}
          </h3>
          <p className="text-[0.92rem] leading-relaxed text-[var(--ink-2)] sm:text-[0.94rem]">
            {t('services.noP')}
          </p>
        </div>
      </ScrollReveal>

      <ScrollReveal className="pb-12 sm:pb-16">
        <SpotlightHeading
          as="h2"
          text={t('faq.heading')}
          className="mb-4 text-[clamp(1.45rem,3vw,1.9rem)] font-bold tracking-[-0.025em] text-[var(--ink)]"
        />
        <div className="border-t border-[var(--line)]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openFaqId === item.id;
            const panelId = `faq-panel-${item.id}`;
            return (
              <div key={item.id} className="border-b border-[var(--line)]">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                  className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 bg-transparent px-1 py-4 text-left text-[0.96rem] font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent-ink)] active:bg-[var(--bg-alt)] sm:text-[0.98rem]"
                >
                  <span>{t(item.questionKey)}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-4 w-4 shrink-0 text-[var(--ink-3)] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div
                    id={panelId}
                    className="px-1 pb-4.5 pr-4 text-[0.9rem] leading-relaxed text-[var(--ink-2)] sm:pr-6 sm:text-[0.92rem]"
                  >
                    {t(item.answerKey)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </ScrollReveal>
    </section>
  );
}
