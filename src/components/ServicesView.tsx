import { useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, SERVICE_CATEGORIES } from '../data/copy';
import type { CalculatorSelection, ServiceCode } from '../types';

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
    <section aria-labelledby="h-services" className="mx-auto max-w-[960px] px-5 sm:px-6">
      <div className="pt-10 pb-8 md:pt-16 md:pb-10">
        <h1
          id="h-services"
          className="mb-2.5 text-[clamp(2.1rem,5vw,3.15rem)] font-bold tracking-[-0.035em] text-balance text-[var(--ink)]"
        >
          {t('services.title')}
        </h1>
        <p className="max-w-[520px] text-base text-[var(--ink-2)] sm:text-[1.08rem]">
          {t('services.sub')}
        </p>
      </div>

      <div className="space-y-10 pb-12">
        {SERVICE_CATEGORIES.map((category) => (
          <div key={category.id}>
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
                  className="grid grid-cols-1 items-center gap-2 border-b border-[var(--line)] py-4.5 md:grid-cols-[240px_1fr_auto_auto] md:gap-5"
                >
                  <h3 className="text-[0.98rem] font-semibold tracking-tight text-[var(--ink)]">
                    {t(row.titleKey)}
                  </h3>
                  <div className="space-y-1">
                    <p className="text-[0.92rem] leading-relaxed text-[var(--ink-2)]">
                      {t(row.descKey)}
                    </p>
                    {row.noteKey && (
                      <p className="text-[0.82rem] leading-relaxed text-[var(--ink-3)]">
                        {t(row.noteKey)}
                      </p>
                    )}
                  </div>
                  <div className="font-mono-tech text-[0.94rem] font-medium whitespace-nowrap text-[var(--ink)] md:text-right">
                    {t(row.priceKey)}
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectService(row.code)}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 justify-self-start bg-transparent px-0.5 py-2 text-[0.92rem] font-medium whitespace-nowrap text-[var(--accent-ink)] underline-offset-4 hover:underline md:justify-self-end"
                  >
                    <span>{t('services.pick')}</span>
                    <span aria-hidden="true">›</span>
                  </button>
                </div>
              ))}
            </div>

            {category.footerNoteKey && (
              <p className="mt-2.5 text-[0.86rem] text-[var(--ink-2)]">
                {t(category.footerNoteKey)}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Combined Price Calculator */}
      <div className="mb-12 rounded-2xl border border-[var(--line)] bg-[var(--bg-alt)] p-6 sm:p-8">
        <div className="mb-6 flex flex-col justify-between gap-2 border-b border-[var(--line)] pb-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-[var(--ink)]">
              {t('calc.title')}
            </h2>
            <p className="mt-1 text-[0.9rem] text-[var(--ink-2)]">{t('calc.sub')}</p>
          </div>
          {hasSelection && (
            <button
              type="button"
              onClick={() => setCalc(INITIAL_CALC)}
              className="self-start cursor-pointer bg-transparent py-1 text-xs font-medium text-[var(--ink-3)] underline-offset-4 hover:text-[var(--ink)] hover:underline sm:self-auto"
            >
              {t('calc.reset')}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.2fr_0.8fr]">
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
                    className={`flex min-h-[52px] cursor-pointer items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all duration-150 ${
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
                      className={`min-h-[40px] cursor-pointer rounded-lg px-2 py-1.5 text-center text-xs font-medium transition-all duration-150 ${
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

          <div className="flex flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--bg)] p-5">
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

            <button
              type="button"
              disabled={!hasSelection}
              onClick={handleRequestCalculator}
              className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-full bg-[var(--accent)] px-5 py-2.5 text-[0.92rem] font-medium whitespace-nowrap text-[var(--on-accent)] transition-all duration-150 hover:bg-[var(--accent-hover)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45"
            >
              {t('calc.cta')}
            </button>
          </div>
        </div>
      </div>

      <div className="mb-14 grid grid-cols-1 gap-6 rounded-2xl border border-[var(--line)] bg-[var(--bg-alt)] p-6 sm:p-8 md:grid-cols-2 md:gap-8">
        <div>
          <h3 className="mb-2 text-xs font-semibold tracking-wider text-[var(--ink-3)] uppercase">
            {t('services.okH')}
          </h3>
          <p className="text-[0.94rem] leading-relaxed text-[var(--ink-2)]">{t('services.okP')}</p>
        </div>
        <div>
          <h3 className="mb-2 text-xs font-semibold tracking-wider text-[var(--ink-3)] uppercase">
            {t('services.noH')}
          </h3>
          <p className="text-[0.94rem] leading-relaxed text-[var(--ink-2)]">{t('services.noP')}</p>
        </div>
      </div>

      <div className="pb-16">
        <h2 className="mb-4 text-[clamp(1.45rem,3vw,1.9rem)] font-bold tracking-[-0.025em] text-[var(--ink)]">
          {t('faq.heading')}
        </h2>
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
                  className="flex min-h-[54px] w-full cursor-pointer items-center justify-between gap-4 bg-transparent py-4 text-left text-[0.98rem] font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent-ink)]"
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
                    className="pb-4.5 pr-6 text-[0.92rem] leading-relaxed text-[var(--ink-2)]"
                  >
                    {t(item.answerKey)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
