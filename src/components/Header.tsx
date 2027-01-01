import React, { useState } from 'react';
import { Menu, X, Sun, Moon, Globe, Search } from 'lucide-react';
import type { ActiveRoute, Language, Theme } from '../types/encyclopedia';

interface HeaderProps {
  route: ActiveRoute;
  onNavigate: (r: ActiveRoute) => void;
  lang: Language;
  onToggleLang: () => void;
  theme: Theme;
  onToggleTheme: () => void;
  onGlobalSearch: (q: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  route,
  onNavigate,
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  onGlobalSearch,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [queryInput, setQueryInput] = useState('');
  const isAr = lang === 'ar';

  const primaryNav: Array<{ label: string; target: ActiveRoute; view: ActiveRoute['view'] }> = [
    { label: isAr ? 'الأنواع' : 'Types', target: { view: 'types' }, view: 'types' },
    { label: isAr ? 'التاريخ' : 'History', target: { view: 'history' }, view: 'history' },
    { label: isAr ? 'الدول' : 'Nations', target: { view: 'countries' }, view: 'countries' },
    { label: isAr ? 'الشركات' : 'Companies', target: { view: 'companies' }, view: 'companies' },
    { label: isAr ? 'العلوم' : 'Science', target: { view: 'science' }, view: 'science' },
  ];

  const secondaryNav: Array<{ label: string; target: ActiveRoute; view: ActiveRoute['view'] }> = [
    { label: isAr ? 'العلماء والمهندسون' : 'Scientists', target: { view: 'scientists' }, view: 'scientists' },
    { label: isAr ? 'مكتبة الصور' : 'Media Center', target: { view: 'media' }, view: 'media' },
    { label: isAr ? 'المقارنات والخريطة' : 'Compare & Map', target: { view: 'explore' }, view: 'explore' },
    { label: isAr ? 'المصادر العالمية' : 'References', target: { view: 'references' }, view: 'references' },
    { label: isAr ? 'إدارة المحتوى' : 'Content Manager', target: { view: 'cms' }, view: 'cms' },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = queryInput.trim();
    if (!trimmed) return;
    onGlobalSearch(trimmed);
    setDrawerOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#070B12]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
      {/* Strict 3-zone top bar contract */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => onNavigate({ view: 'home' })}
          className="text-sm sm:text-base font-bold tracking-tight text-slate-900 dark:text-slate-100 hover:text-blue-700 dark:hover:text-sky-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          WISAM MISSILE &amp; ROCKET
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300" aria-label="Primary navigation">
          {primaryNav.map((item) => {
            const active = route.view === item.view;
            return (
              <button
                key={item.view}
                type="button"
                onClick={() => onNavigate(item.target)}
                className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                  active
                    ? 'text-blue-700 dark:text-sky-400 border-blue-700 dark:border-sky-400'
                    : 'border-transparent hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate({ view: 'media' })}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-medium text-white bg-slate-900 hover:bg-blue-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isAr ? 'مكتبة الصور' : 'Media Archive'}
          </button>
          <button
            type="button"
            onClick={() => setDrawerOpen((v) => !v)}
            aria-label={isAr ? 'القائمة' : 'Menu'}
            className="inline-flex items-center justify-center w-10 h-10 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors cursor-pointer"
          >
            {drawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Expandable encyclopedia directory & utility bar (language, theme, search, secondary links) */}
      {drawerOpen && (
        <div className="border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B111C]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <form onSubmit={handleSearch} className="relative flex-1 max-w-xl">
                <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
                <input
                  type="text"
                  value={queryInput}
                  onChange={(e) => setQueryInput(e.target.value)}
                  placeholder={isAr ? 'ابحث عن صاروخ، دولة، شركة، عالم، أو مبدأ علمي...' : 'Search rockets, nations, companies, scientists, physics...'}
                  className="w-full ps-10 pe-24 py-2.5 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/40"
                />
                <button
                  type="submit"
                  className="absolute end-1.5 top-1/2 -translate-y-1/2 px-3 py-1.5 text-xs font-medium bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950 rounded cursor-pointer whitespace-nowrap"
                >
                  {isAr ? 'بحث' : 'Search'}
                </button>
              </form>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={onToggleLang}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Globe className="w-4 h-4" />
                  <span>{isAr ? 'English (LTR)' : 'العربية (RTL)'}</span>
                </button>
                <button
                  type="button"
                  onClick={onToggleTheme}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md cursor-pointer whitespace-nowrap shrink-0"
                >
                  {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                  <span>{theme === 'dark' ? (isAr ? 'وضع نهاري' : 'Light Mode') : (isAr ? 'وضع ليلي' : 'Dark Mode')}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
              {primaryNav.map((item) => (
                <button
                  key={`m-${item.view}`}
                  type="button"
                  onClick={() => {
                    onNavigate(item.target);
                    setDrawerOpen(false);
                  }}
                  className="lg:hidden text-start px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-blue-700 dark:hover:text-sky-400 hover:bg-white dark:hover:bg-slate-800 rounded cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
              {secondaryNav.map((item) => (
                <button
                  key={item.view}
                  type="button"
                  onClick={() => {
                    onNavigate(item.target);
                    setDrawerOpen(false);
                  }}
                  className={`text-start px-3 py-2 text-sm font-medium rounded cursor-pointer transition-colors ${
                    route.view === item.view
                      ? 'bg-blue-700/10 text-blue-700 dark:bg-sky-500/15 dark:text-sky-400'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-800 hover:text-blue-700 dark:hover:text-sky-400'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
