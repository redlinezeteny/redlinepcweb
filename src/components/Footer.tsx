import type { ViewId } from '../types';

interface FooterProps {
  t: (key: string) => string;
  onNavigate: (view: ViewId) => void;
}

const NAV_LINKS: { id: ViewId; labelKey: string }[] = [
  { id: 'home', labelKey: 'nav.home' },
  { id: 'services', labelKey: 'nav.services' },
  { id: 'work', labelKey: 'nav.work' },
  { id: 'contact', labelKey: 'nav.contact' },
];

export function Footer({ t, onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--bg-alt)] pt-5 pb-[max(24px,env(safe-area-inset-bottom))] text-[0.8rem] text-[var(--ink-3)] sm:pt-6">
      <div className="mx-auto flex max-w-[960px] flex-col items-start justify-between gap-2.5 px-4 sm:flex-row sm:items-center sm:gap-3 sm:px-6">
        <span>{t('footer.copy')}</span>
        <div className="flex flex-wrap gap-x-5 gap-y-0.5">
          {NAV_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className="inline-flex min-h-[44px] cursor-pointer items-center bg-transparent py-2 text-[0.84rem] whitespace-nowrap text-[var(--ink-2)] transition-colors hover:text-[var(--ink)] sm:min-h-[36px] sm:text-[0.82rem]"
            >
              {t(item.labelKey)}
            </button>
          ))}
          <a
            href="https://www.instagram.com/redline_pc_hun/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center py-2 text-[0.84rem] whitespace-nowrap text-[var(--ink-2)] no-underline transition-colors hover:text-[var(--ink)] sm:min-h-[36px] sm:text-[0.82rem]"
          >
            Instagram
          </a>
          <a
            href="https://linktr.ee/officialredlinepc"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center py-2 text-[0.84rem] whitespace-nowrap text-[var(--ink-2)] no-underline transition-colors hover:text-[var(--ink)] sm:min-h-[36px] sm:text-[0.82rem]"
          >
            Linktree
          </a>
        </div>
      </div>
    </footer>
  );
}
