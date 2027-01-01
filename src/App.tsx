import React, { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Lightbox } from './components/Lightbox';
import type { LightboxPayload } from './components/VerifiedImage';
import { HomeView } from './views/HomeView';
import { TypesView } from './views/TypesView';
import { HistoryView } from './views/HistoryView';
import { CountriesView } from './views/CountriesView';
import { CompaniesView } from './views/CompaniesView';
import { ScienceView } from './views/ScienceView';
import { ScientistsView } from './views/ScientistsView';
import { MediaCenterView } from './views/MediaCenterView';
import { ExploreView } from './views/ExploreView';
import { ReferencesView } from './views/ReferencesView';
import { CmsView } from './views/CmsView';
import { SearchView } from './views/SearchView';
import { createDefaultStore } from './data/defaultStore';
import type { ActiveRoute, EncyclopediaStore, Language, MediaAsset, Theme } from './types/encyclopedia';

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error.message || 'Unexpected error' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50 dark:bg-[#070B12] text-slate-900 dark:text-slate-100">
          <div className="max-w-md w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-8 text-center space-y-4">
            <h1 className="text-xl font-semibold">WISAM Missile &amp; Rocket Technology</h1>
            <p className="text-sm text-slate-600 dark:text-slate-400">{this.state.message}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2 text-xs font-medium text-white bg-slate-900 dark:bg-sky-500 dark:text-slate-950 rounded-md cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('wisam_lang');
    return saved === 'en' ? 'en' : 'ar';
  });

  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('wisam_theme');
    return saved === 'dark' ? 'dark' : 'light';
  });

  const [store, setStore] = useState<EncyclopediaStore>(() => createDefaultStore());
  const [route, setRoute] = useState<ActiveRoute>({ view: 'home' });
  const [lightbox, setLightbox] = useState<LightboxPayload | null>(null);

  // Sync RTL/LTR & lang attribute on <html>
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('wisam_lang', lang);
  }, [lang]);

  // Sync dark class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('wisam_theme', theme);
  }, [theme]);

  // Load persisted CMS overrides from server API if available
  useEffect(() => {
    let active = true;
    fetch('/api/cms')
      .then((r) => r.json())
      .then((payload) => {
        if (active && payload?.exists && payload?.data?.rocketTypes?.length) {
          setStore(payload.data as EncyclopediaStore);
        }
      })
      .catch(() => {
        // Gracefully remain on bundled authoritative dataset
      });
    return () => {
      active = false;
    };
  }, []);

  const navigate = (next: ActiveRoute) => {
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateStore = async (next: EncyclopediaStore) => {
    setStore(next);
    try {
      await fetch('/api/cms', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(next),
      });
    } catch {
      // UI state remains updated locally
    }
  };

  const handleResetStore = async () => {
    const fresh = createDefaultStore();
    setStore(fresh);
    try {
      await fetch('/api/cms', { method: 'DELETE' });
    } catch {
      // Non-fatal
    }
  };

  const handleAddMedia = (asset: MediaAsset) => {
    const exists = store.media.some((m) => m.url === asset.url);
    if (exists) return;
    const next: EncyclopediaStore = {
      ...store,
      media: [asset, ...store.media],
      updatedAt: new Date().toISOString(),
    };
    void handleUpdateStore(next);
  };

  const isAr = lang === 'ar';

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-[#070B12] dark:text-slate-100 transition-colors duration-200">
        <Header
          route={route}
          onNavigate={navigate}
          lang={lang}
          onToggleLang={() => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'))}
          theme={theme}
          onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
          onGlobalSearch={(q) => navigate({ view: 'search', query: q })}
        />

        <main className="flex-1">
          {route.view === 'home' && (
            <HomeView
              store={store}
              lang={lang}
              theme={theme}
              onToggleLang={() => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'))}
              onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
              onNavigate={navigate}
              onGlobalSearch={(q) => navigate({ view: 'search', query: q })}
              onZoom={setLightbox}
            />
          )}

          {route.view === 'types' && (
            <TypesView
              store={store}
              selectedId={route.id}
              onSelect={(id) => navigate({ view: 'types', id })}
              lang={lang}
              onZoom={setLightbox}
            />
          )}

          {route.view === 'history' && (
            <HistoryView store={store} lang={lang} onZoom={setLightbox} />
          )}

          {route.view === 'countries' && (
            <CountriesView
              store={store}
              selectedId={route.id}
              onSelect={(id) => navigate({ view: 'countries', id })}
              onNavigate={navigate}
              lang={lang}
              onZoom={setLightbox}
            />
          )}

          {route.view === 'companies' && (
            <CompaniesView
              store={store}
              selectedId={route.id}
              onSelect={(id) => navigate({ view: 'companies', id })}
              onNavigate={navigate}
              lang={lang}
              onZoom={setLightbox}
            />
          )}

          {route.view === 'science' && (
            <ScienceView
              store={store}
              selectedId={route.id}
              onSelect={(id) => navigate({ view: 'science', id })}
              lang={lang}
              onZoom={setLightbox}
            />
          )}

          {route.view === 'scientists' && (
            <ScientistsView
              store={store}
              selectedId={route.id}
              onSelect={(id) => navigate({ view: 'scientists', id })}
              lang={lang}
              onZoom={setLightbox}
            />
          )}

          {route.view === 'media' && (
            <MediaCenterView
              store={store}
              lang={lang}
              onZoom={setLightbox}
              onAddMedia={handleAddMedia}
            />
          )}

          {route.view === 'explore' && (
            <ExploreView store={store} onNavigate={navigate} lang={lang} />
          )}

          {route.view === 'references' && (
            <ReferencesView store={store} lang={lang} onZoom={setLightbox} />
          )}

          {route.view === 'cms' && (
            <CmsView
              store={store}
              onUpdateStore={handleUpdateStore}
              onResetStore={handleResetStore}
              lang={lang}
            />
          )}

          {route.view === 'search' && (
            <SearchView
              query={route.query}
              store={store}
              lang={lang}
              onNavigate={navigate}
              onQueryChange={(q) => setRoute({ view: 'search', query: q })}
            />
          )}
        </main>

        <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#090F1A] mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-12 gap-8 text-xs text-slate-600 dark:text-slate-400">
            <div className="md:col-span-5 space-y-3">
              <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                WISAM MISSILE &amp; ROCKET TECHNOLOGY
              </p>
              <p className="leading-relaxed max-w-md">
                {isAr
                  ? 'موسوعة علمية وتاريخية مرجعية ثنائية اللغة مخصصة للتوثيق التعليمي والأكاديمي لتكنولوجيا الصواريخ والفضاء، دون نشر أي تعليمات تصنيعية أو تشغيلية للأسلحة.'
                  : 'Authoritative bilingual encyclopedia dedicated strictly to educational, scientific, and historical documentation of rocket and space technology.'}
              </p>
              <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                {isAr ? 'مصادر الصور: NASA Image Library · Wikimedia Commons' : 'Archival imagery: NASA Image Library · Wikimedia Commons'}
              </p>
            </div>

            <div className="md:col-span-3 space-y-2.5">
              <p className="font-semibold text-slate-900 dark:text-slate-100">{isAr ? 'الأقسام الرئيسية' : 'Encyclopedia'}</p>
              <ul className="space-y-2">
                <li><button type="button" onClick={() => navigate({ view: 'types' })} className="hover:text-blue-700 dark:hover:text-sky-400 cursor-pointer">{isAr ? 'أنواع الصواريخ (12)' : 'Rocket Types (12)'}</button></li>
                <li><button type="button" onClick={() => navigate({ view: 'history' })} className="hover:text-blue-700 dark:hover:text-sky-400 cursor-pointer">{isAr ? 'التاريخ والخط الزمني' : 'History & Timeline'}</button></li>
                <li><button type="button" onClick={() => navigate({ view: 'countries' })} className="hover:text-blue-700 dark:hover:text-sky-400 cursor-pointer">{isAr ? 'الدول المصنعة (16)' : 'Nations (16)'}</button></li>
                <li><button type="button" onClick={() => navigate({ view: 'companies' })} className="hover:text-blue-700 dark:hover:text-sky-400 cursor-pointer">{isAr ? 'الشركات والوكالات (13)' : 'Manufacturers (13)'}</button></li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2.5">
              <p className="font-semibold text-slate-900 dark:text-slate-100">{isAr ? 'الأدوات والمراجع' : 'Research & Tools'}</p>
              <ul className="space-y-2">
                <li><button type="button" onClick={() => navigate({ view: 'science' })} className="hover:text-blue-700 dark:hover:text-sky-400 cursor-pointer">{isAr ? 'الموسوعة العلمية والهندسية' : 'Science & Engineering'}</button></li>
                <li><button type="button" onClick={() => navigate({ view: 'scientists' })} className="hover:text-blue-700 dark:hover:text-sky-400 cursor-pointer">{isAr ? 'العلماء والمهندسون (10)' : 'Scientists & Pioneers (10)'}</button></li>
                <li><button type="button" onClick={() => navigate({ view: 'media' })} className="hover:text-blue-700 dark:hover:text-sky-400 cursor-pointer">{isAr ? 'مركز الصور والمخططات' : 'Media Center & Validator'}</button></li>
                <li><button type="button" onClick={() => navigate({ view: 'explore' })} className="hover:text-blue-700 dark:hover:text-sky-400 cursor-pointer">{isAr ? 'المقارنات والخريطة العالمية' : 'Compare & World Map'}</button></li>
                <li><button type="button" onClick={() => navigate({ view: 'cms' })} className="hover:text-blue-700 dark:hover:text-sky-400 cursor-pointer">{isAr ? 'إدارة المحتوى' : 'Content Manager'}</button></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-200 dark:border-slate-800 py-4 text-center text-[11px] text-slate-500 dark:text-slate-400">
            © 2027 WISAM Missile &amp; Rocket Technology — {isAr ? 'جميع الحقوق العلمية والمراجع منسوبة لمصادرها الرسمية.' : 'All citations and archival imagery credited to their official sources.'}
          </div>
        </footer>

        <Lightbox payload={lightbox} lang={lang} onClose={() => setLightbox(null)} />
      </div>
    </ErrorBoundary>
  );
}
