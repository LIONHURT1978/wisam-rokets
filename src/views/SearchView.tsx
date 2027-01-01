import React from 'react';
import { VerifiedImage } from '../components/VerifiedImage';
import type { ActiveRoute, EncyclopediaStore, Language } from '../types/encyclopedia';

interface SearchViewProps {
  query: string;
  store: EncyclopediaStore;
  lang: Language;
  onNavigate: (r: ActiveRoute) => void;
  onQueryChange: (q: string) => void;
}

export const SearchView: React.FC<SearchViewProps> = ({ query, store, lang, onNavigate, onQueryChange }) => {
  const isAr = lang === 'ar';
  const q = query.trim().toLowerCase();

  const matches = (str: string) => str.toLowerCase().includes(q);

  const types = q
    ? store.rocketTypes.filter(
        (r) => matches(r.title.ar) || matches(r.title.en) || matches(r.definition.ar) || matches(r.definition.en)
      )
    : [];

  const countries = q
    ? store.countries.filter(
        (c) =>
          matches(c.name.ar) ||
          matches(c.name.en) ||
          matches(c.activeSpaceAgency) ||
          matches(c.overview.ar) ||
          matches(c.overview.en)
      )
    : [];

  const companies = q
    ? store.companies.filter(
        (co) =>
          matches(co.name) ||
          matches(co.history.ar) ||
          matches(co.history.en) ||
          co.majorPrograms.en.some(matches)
      )
    : [];

  const scientists = q
    ? store.scientists.filter(
        (s) => matches(s.name.ar) || matches(s.name.en) || matches(s.specialty.ar) || matches(s.specialty.en)
      )
    : [];

  const science = q
    ? store.scienceModules.filter(
        (m) => matches(m.title.ar) || matches(m.title.en) || matches(m.summary.ar) || matches(m.summary.en)
      )
    : [];

  const history = q
    ? store.history.filter(
        (h) => matches(h.title.ar) || matches(h.title.en) || matches(h.summary.ar) || matches(h.summary.en)
      )
    : [];

  const total = types.length + countries.length + companies.length + scientists.length + science.length + history.length;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <header className="space-y-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <h1 className="text-2xl md:text-3xl font-serif font-semibold text-slate-900 dark:text-slate-100">
          {isAr ? 'محرك البحث المتقدم في الموسوعة' : 'Global Encyclopedia Search'}
        </h1>
        <input
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder={isAr ? 'ابحث بالعربية أو الإنجليزية...' : 'Search in English or Arabic...'}
          className="w-full max-w-2xl px-4 py-3 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md"
        />
        <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
          {q ? `${total} ${isAr ? 'نتيجة مطابقة لـ' : 'results matching'} "${query}"` : isAr ? 'اكتب كلمة للبحث في جميع أقسام الموسوعة.' : 'Type a keyword to search across all sections.'}
        </p>
      </header>

      {q && total === 0 && (
        <div className="p-10 border border-dashed border-slate-300 dark:border-slate-700 text-center text-sm text-slate-500 dark:text-slate-400">
          {isAr ? 'لم يُعثر على نتائج مطابقة. جرب مصطلحات مثل: الفضاء، Saturn، SpaceX، الهند، غودارد، أو الدفع.' : 'No matching entries found. Try terms like: Space, Falcon, SpaceX, India, Goddard, or Propulsion.'}
        </div>
      )}

      {types.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{isAr ? 'أنواع الصواريخ' : 'Rocket Classifications'} ({types.length})</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {types.map((r) => (
              <button key={r.id} type="button" onClick={() => onNavigate({ view: 'types', id: r.id })} className="text-start flex gap-4 p-3 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 hover:border-blue-600 cursor-pointer">
                <div className="w-24 h-20 shrink-0 overflow-hidden"><VerifiedImage imageKey={r.imageKey} alt={r.title[lang]} lang={lang} className="w-full h-full" /></div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">{r.title[lang]}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mt-1">{r.subtitle[lang]}</p>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {countries.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{isAr ? 'الدول والوكالات' : 'Nations & Space Agencies'} ({countries.length})</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {countries.map((c) => (
              <button key={c.id} type="button" onClick={() => onNavigate({ view: 'countries', id: c.id })} className="text-start p-4 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 hover:border-blue-600 cursor-pointer">
                <p className="text-xs font-mono text-slate-500">{c.activeSpaceAgency}</p>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-0.5">{c.name[lang]}</h3>
              </button>
            ))}
          </div>
        </section>
      )}

      {companies.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{isAr ? 'الشركات المصنعة' : 'Manufacturers'} ({companies.length})</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {companies.map((co) => (
              <button key={co.id} type="button" onClick={() => onNavigate({ view: 'companies', id: co.id })} className="text-start p-4 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 hover:border-blue-600 cursor-pointer">
                <p className="text-xs font-mono text-slate-500">{co.founded} · {co.countryName[lang]}</p>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-0.5">{co.name}</h3>
              </button>
            ))}
          </div>
        </section>
      )}

      {scientists.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{isAr ? 'العلماء والمهندسون' : 'Scientists & Pioneers'} ({scientists.length})</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {scientists.map((s) => (
              <button key={s.id} type="button" onClick={() => onNavigate({ view: 'scientists', id: s.id })} className="text-start p-4 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 hover:border-blue-600 cursor-pointer">
                <p className="text-xs font-mono text-slate-500">{s.nationality[lang]}</p>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-0.5">{s.name[lang]}</h3>
              </button>
            ))}
          </div>
        </section>
      )}

      {(science.length > 0 || history.length > 0) && (
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{isAr ? 'العلوم والتاريخ' : 'Science & Historical Milestones'}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {science.map((m) => (
              <button key={m.id} type="button" onClick={() => onNavigate({ view: 'science', id: m.id })} className="text-start p-4 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 hover:border-blue-600 cursor-pointer">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">{m.title[lang]}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{m.summary[lang]}</p>
              </button>
            ))}
            {history.map((h) => (
              <button key={h.id} type="button" onClick={() => onNavigate({ view: 'history' })} className="text-start p-4 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 hover:border-blue-600 cursor-pointer">
                <p className="text-xs font-mono text-slate-500">{h.displayYear[lang]}</p>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-0.5">{h.title[lang]}</h3>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
