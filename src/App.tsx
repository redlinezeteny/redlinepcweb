import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { AboutView } from './components/AboutView';
import { ContactView } from './components/ContactView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { IntroCurtain } from './components/IntroCurtain';
import { Lightbox } from './components/Lightbox';
import { PolicyView } from './components/PolicyView';
import { ServicesView } from './components/ServicesView';
import { WorkView } from './components/WorkView';
import { BUDGET_TIERS, COPY } from './data/copy';
import type { BudgetTierId, BuildPhoto, Lang, ServiceCode, Theme, ViewId } from './types';

const VALID_VIEWS: readonly ViewId[] = [
  'home',
  'about',
  'services',
  'work',
  'contact',
  'privacy',
  'legal',
];

function getInitialView(): ViewId {
  if (typeof window === 'undefined') return 'home';
  const h = window.location.hash.slice(1) as ViewId;
  return VALID_VIEWS.includes(h) ? h : 'home';
}

function getInitialLang(): Lang {
  if (typeof window === 'undefined') return 'en';
  try {
    return localStorage.getItem('redlinepc_lang') === 'hu' ? 'hu' : 'en';
  } catch {
    return 'en';
  }
}

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  try {
    return localStorage.getItem('redlinepc_theme') === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export default function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [activeView, setActiveView] = useState<ViewId>(getInitialView);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceCode | ''>('');
  const [prefillText, setPrefillText] = useState('');
  const [prefillNonce, setPrefillNonce] = useState(0);
  const [lightboxPhoto, setLightboxPhoto] = useState<BuildPhoto | null>(null);
  const [ready, setReady] = useState(false);

  const t = useCallback(
    (key: string): string => {
      return (COPY[lang] && COPY[lang][key]) || COPY.en[key] || COPY.hu[key] || key;
    },
    [lang]
  );

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t('meta.title');
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', t('meta.desc'));
    }
    try {
      localStorage.setItem('redlinepc_lang', lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang, t]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('redlinepc_theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const locked = drawerOpen || lightboxPhoto !== null;
    document.body.style.overflow = locked ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen, lightboxPhoto]);

  useEffect(() => {
    const handleHashChange = () => {
      const next = window.location.hash.slice(1) as ViewId;
      if (VALID_VIEWS.includes(next)) {
        setActiveView(next);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && drawerOpen && !lightboxPhoto) {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [drawerOpen, lightboxPhoto]);

  const handleNavigate = useCallback((view: ViewId) => {
    const target = VALID_VIEWS.includes(view) ? view : 'home';
    setActiveView(target);
    setDrawerOpen(false);
    try {
      window.history.replaceState(null, '', `#${target}`);
    } catch {
      // Ignore history restriction errors
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleSelectService = useCallback(
    (service: ServiceCode) => {
      setSelectedService(service);
      handleNavigate('contact');
    },
    [handleNavigate]
  );

  const handleRequestPackage = useCallback(
    (primaryService: ServiceCode, summaryText: string) => {
      setSelectedService(primaryService);
      setPrefillText(summaryText);
      setPrefillNonce((n) => n + 1);
      handleNavigate('contact');
    },
    [handleNavigate]
  );

  const handleOrderBuildWithBudget = useCallback(
    (budgetTier: BudgetTierId) => {
      const tier = BUDGET_TIERS.find((item) => item.id === budgetTier);
      setSelectedService('build');
      if (tier) {
        setPrefillText(t(tier.prefillKey));
        setPrefillNonce((n) => n + 1);
      }
      handleNavigate('contact');
    },
    [handleNavigate, t]
  );

  const handleReady = useCallback(() => {
    setReady(true);
  }, []);

  return (
    <div className="flex min-h-dvh flex-col bg-[var(--bg)] text-[var(--ink)]">
      <IntroCurtain tagline={t('home.tag')} onReady={handleReady} />

      <a
        href="#main"
        className="fixed -top-20 left-4 z-[999] rounded-full bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--on-accent)] no-underline focus:top-3"
      >
        {t('a11y.skip')}
      </a>

      <Header
        activeView={activeView}
        lang={lang}
        theme={theme}
        drawerOpen={drawerOpen}
        t={t}
        onNavigate={handleNavigate}
        onLangChange={setLang}
        onThemeToggle={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
        onDrawerToggle={() => setDrawerOpen((prev) => !prev)}
        onDrawerClose={() => setDrawerOpen(false)}
      />

      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        <MotionConfig reducedMotion="user">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeView}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              {activeView === 'home' && (
                <HomeView ready={ready} t={t} onNavigate={handleNavigate} />
              )}
              {activeView === 'about' && <AboutView t={t} onNavigate={handleNavigate} />}
              {activeView === 'services' && (
                <ServicesView
                  t={t}
                  onSelectService={handleSelectService}
                  onRequestPackage={handleRequestPackage}
                />
              )}
              {activeView === 'work' && (
                <WorkView
                  t={t}
                  onOrderBuild={handleOrderBuildWithBudget}
                  onZoomPhoto={setLightboxPhoto}
                />
              )}
              {activeView === 'contact' && (
                <ContactView
                  lang={lang}
                  selectedService={selectedService}
                  prefillText={prefillText}
                  prefillNonce={prefillNonce}
                  t={t}
                  onServiceChange={setSelectedService}
                />
              )}
              {activeView === 'privacy' && (
                <PolicyView variant="privacy" t={t} onNavigate={handleNavigate} />
              )}
              {activeView === 'legal' && (
                <PolicyView variant="legal" t={t} onNavigate={handleNavigate} />
              )}
            </motion.div>
          </AnimatePresence>
        </MotionConfig>
      </main>

      <Lightbox
        photo={lightboxPhoto}
        t={t}
        onClose={() => setLightboxPhoto(null)}
      />

      <Footer activeView={activeView} t={t} onNavigate={handleNavigate} />
    </div>
  );
}
