import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import type { Lang, Theme, ViewId } from '../types';

interface HeaderProps {
  activeView: ViewId;
  lang: Lang;
  theme: Theme;
  drawerOpen: boolean;
  t: (key: string) => string;
  onNavigate: (view: ViewId) => void;
  onLangChange: (lang: Lang) => void;
  onThemeToggle: () => void;
  onDrawerToggle: () => void;
  onDrawerClose: () => void;
}

const NAV_ITEMS: { id: ViewId; labelKey: string }[] = [
  { id: 'home', labelKey: 'nav.home' },
  { id: 'about', labelKey: 'nav.about' },
  { id: 'services', labelKey: 'nav.services' },
  { id: 'work', labelKey: 'nav.work' },
  { id: 'contact', labelKey: 'nav.contact' },
];

export function Header({
  activeView,
  lang,
  theme,
  drawerOpen,
  t,
  onNavigate,
  onLangChange,
  onThemeToggle,
  onDrawerToggle,
  onDrawerClose,
}: HeaderProps) {
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && drawerOpen) {
        onDrawerClose();
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [drawerOpen, onDrawerClose]);

  const mobileDrawer = (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {drawerOpen && (
          <motion.nav
            id="mobile-drawer"
            aria-label={t('a11y.mobileNav')}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-[calc(3.5rem+1px+env(safe-area-inset-top))] bottom-0 z-[60] flex flex-col justify-between overflow-y-auto overscroll-contain bg-[var(--bg)] pt-3 pr-[max(20px,env(safe-area-inset-right))] pb-[max(24px,env(safe-area-inset-bottom))] pl-[max(20px,env(safe-area-inset-left))] md:hidden"
          >
            <div className="flex flex-col">
              {NAV_ITEMS.map((item) => {
                const isCurrent = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={`flex min-h-[56px] w-full cursor-pointer items-center justify-between border-b border-[var(--line)] px-1 py-3.5 text-left text-[1.4rem] tracking-tight transition-colors active:bg-[var(--bg-alt)] ${
                      isCurrent ? 'font-bold text-[var(--accent-ink)]' : 'font-semibold text-[var(--ink)]'
                    }`}
                  >
                    <span>{t(item.labelKey)}</span>
                    <span
                      aria-hidden="true"
                      className={`text-xl font-normal ${
                        isCurrent ? 'text-[var(--accent-ink)]' : 'text-[var(--ink-3)]'
                      }`}
                    >
                      ›
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 space-y-4 border-t border-[var(--line)] pt-5">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-full bg-[var(--accent)] px-6 py-3 text-[0.96rem] font-medium whitespace-nowrap text-[var(--on-accent)] transition-colors hover:bg-[var(--accent-hover)] active:scale-[0.98]"
              >
                {t('home.cta1')}
              </button>

              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <a
                  href="https://www.instagram.com/redline_pc_hun/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center font-medium text-[var(--accent-ink)] no-underline hover:underline"
                >
                  Instagram ↗
                </a>
                <a
                  href="https://linktr.ee/officialredlinepc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center font-medium text-[var(--accent-ink)] no-underline hover:underline"
                >
                  Linktree ↗
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-[var(--line)] pt-2 text-xs">
                <button
                  type="button"
                  onClick={() => onNavigate('privacy')}
                  className={`inline-flex min-h-[44px] cursor-pointer items-center bg-transparent py-1 transition-colors ${
                    activeView === 'privacy'
                      ? 'font-semibold text-[var(--accent-ink)]'
                      : 'text-[var(--ink-2)] hover:text-[var(--ink)]'
                  }`}
                >
                  {t('nav.privacy')}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('legal')}
                  className={`inline-flex min-h-[44px] cursor-pointer items-center bg-transparent py-1 transition-colors ${
                    activeView === 'legal'
                      ? 'font-semibold text-[var(--accent-ink)]'
                      : 'text-[var(--ink-2)] hover:text-[var(--ink)]'
                  }`}
                >
                  {t('nav.legal')}
                </button>
              </div>

              <p className="text-xs leading-relaxed text-[var(--ink-3)]">
                {t('contact.coverageList')}
              </p>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </MotionConfig>
  );

  return (
    <>
      <MotionConfig reducedMotion="user">
        <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--bg-nav)] pt-[env(safe-area-inset-top)] backdrop-blur-xl backdrop-saturate-150">
          <div className="mx-auto flex h-14 max-w-[960px] items-center justify-between gap-2 pl-[max(16px,env(safe-area-inset-left))] pr-[max(12px,env(safe-area-inset-right))] sm:gap-4 sm:px-6">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap text-[0.96rem] font-semibold tracking-tight text-[var(--ink)] no-underline sm:gap-2.5 sm:text-[0.98rem]"
              aria-label="RedlinePC Home"
            >
              <span
                className="grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full bg-[var(--coral)]"
                aria-hidden="true"
              >
                <svg width="13" height="13" viewBox="0 0 32 32" fill="none">
                  <rect x="4" y="6" width="24" height="16" rx="2.5" stroke="#FFFFFF" strokeWidth="2.6" />
                  <line x1="16" y1="22" x2="16" y2="26" stroke="#FFFFFF" strokeWidth="2.6" />
                  <line x1="10" y1="26" x2="22" y2="26" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
                </svg>
              </span>
              <span>RedlinePC</span>
            </a>

            <nav className="hidden items-center gap-5 md:flex lg:gap-7" aria-label={t('a11y.primaryNav')}>
              {NAV_ITEMS.map((item) => {
                const isCurrent = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={`relative shrink-0 cursor-pointer whitespace-nowrap bg-transparent px-0.5 py-2 text-sm transition-colors duration-150 ${
                      isCurrent
                        ? 'font-semibold text-[var(--ink)]'
                        : 'font-normal text-[var(--ink-2)] hover:text-[var(--ink)]'
                    }`}
                  >
                    <span>{t(item.labelKey)}</span>
                    {isCurrent && (
                      <motion.span
                        layoutId="header-nav-underline"
                        aria-hidden="true"
                        transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                        className="absolute right-0.5 bottom-[3px] left-0.5 h-[2px] rounded-full bg-[var(--accent)]"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="flex shrink-0 items-center gap-1 sm:gap-2">
              <div
                className="inline-flex rounded-full bg-[var(--bg-alt)] p-[3px]"
                role="group"
                aria-label={t('a11y.langSwitch')}
              >
                <div className="relative grid grid-cols-2">
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-y-0 left-0 w-1/2 rounded-full bg-[var(--bg)] shadow-xs transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                      lang === 'hu' ? 'translate-x-full' : 'translate-x-0'
                    }`}
                  />
                  {(['en', 'hu'] as const).map((code) => {
                    const active = lang === code;
                    return (
                      <button
                        key={code}
                        type="button"
                        onClick={() => onLangChange(code)}
                        aria-pressed={active}
                        className={`relative z-10 min-h-[38px] min-w-[36px] cursor-pointer whitespace-nowrap rounded-full px-2 py-1 text-center text-xs font-semibold transition-colors duration-150 sm:min-h-[28px] sm:min-w-[38px] sm:px-2.5 ${
                          active ? 'text-[var(--ink)]' : 'text-[var(--ink-2)] hover:text-[var(--ink)]'
                        }`}
                      >
                        {code.toUpperCase()}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={onThemeToggle}
                aria-label={t('a11y.themeToggle')}
                className="group grid h-11 w-11 cursor-pointer place-items-center rounded-full text-[var(--ink-2)] transition-colors duration-150 hover:bg-[var(--bg-alt)] hover:text-[var(--ink)] active:scale-95 sm:h-10 sm:w-10"
              >
                <span className="relative block h-[18px] w-[18px] overflow-hidden" aria-hidden="true">
                  {/* Rising Sun (Light Mode) */}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`absolute inset-0 h-full w-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                      theme === 'light'
                        ? 'translate-y-0 scale-100 opacity-100'
                        : 'translate-y-5 scale-75 opacity-0'
                    }`}
                  >
                    <circle cx="12" cy="12" r="4" />
                    <g
                      className={`origin-center transition-transform duration-500 delay-75 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                        theme === 'light' ? 'scale-100 rotate-0' : 'scale-50 -rotate-45'
                      }`}
                    >
                      <path d="M12 2v2" />
                      <path d="M12 20v2" />
                      <path d="m4.93 4.93 1.41 1.41" />
                      <path d="m17.66 17.66 1.41 1.41" />
                      <path d="M2 12h2" />
                      <path d="M20 12h2" />
                      <path d="m6.34 17.66-1.41 1.41" />
                      <path d="m19.07 4.93-1.41 1.41" />
                    </g>
                  </svg>

                  {/* Rising Moon (Dark Mode) */}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`absolute inset-0 h-full w-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                      theme === 'dark'
                        ? 'translate-y-0 scale-100 rotate-0 opacity-100'
                        : 'translate-y-5 scale-75 -rotate-45 opacity-0'
                    }`}
                  >
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                  </svg>
                </span>
              </button>

              <button
                type="button"
                onClick={onDrawerToggle}
                aria-expanded={drawerOpen}
                aria-controls="mobile-drawer"
                aria-label={drawerOpen ? t('a11y.menuClose') : t('a11y.menuOpen')}
                className="grid h-11 w-11 cursor-pointer place-items-center rounded-full text-[var(--ink-2)] transition-colors duration-150 hover:bg-[var(--bg-alt)] hover:text-[var(--ink)] active:scale-95 md:hidden"
              >
                {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </header>
      </MotionConfig>
      {typeof document !== 'undefined' ? createPortal(mobileDrawer, document.body) : mobileDrawer}
    </>
  );
}
