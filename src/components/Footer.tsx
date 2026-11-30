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
    <footer className="border-t border-[var(--line)] bg-[var(--bg-alt)] py-6 text-[0.8rem] text-[var(--ink-3)]">
      <div className="mx-auto flex max-w-[960px] flex-col items-start justify-between gap-3 px-5 sm:flex-row sm:items-center sm:px-6">
        <span>{t('footer.copy')}</span>
        <div className="flex flex-wrap gap-x-5 gap-y-1">
          {NAV_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className="inline-flex min-h-[36px] cursor-pointer items-center bg-transparent py-2 text-[0.82rem] whitespace-nowrap text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]"
            >
              {t(item.labelKey)}
            </button>
          ))}
          <a
            href="https://www.instagram.com/redline_pc_hun/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center py-2 text-[0.82rem] whitespace-nowrap text-[var(--ink-2)] no-underline transition-colors hover:text-[var(--ink)]"
          >
            Instagram
          </a>
          <a
            href="https://linktr.ee/officialredlinepc"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center py-2 text-[0.82rem] whitespace-nowrap text-[var(--ink-2)] no-underline transition-colors hover:text-[var(--ink)]"
          >
            Linktree
          </a>
        </div>
      </div>
    </footer>
  );
}
