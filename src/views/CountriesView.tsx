import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { VerifiedImage, type LightboxPayload } from '../components/VerifiedImage';
import { WorldMap } from '../components/WorldMap';
import { domainLabel } from '../lib/i18n';
import type { ActiveRoute, DomainScope, EncyclopediaStore, Language } from '../types/encyclopedia';

interface CountriesViewProps {
  store: EncyclopediaStore;
  selectedId?: string;
  onSelect: (id?: string) => void;
  onNavigate: (r: ActiveRoute) => void;
  lang: Language;
  onZoom: (payload: LightboxPayload) => void;
}

export const CountriesView: React.FC<CountriesViewProps> = ({
  store,
  selectedId,
  onSelect,
  onNavigate,
  lang,
  onZoom,
}) => {
  const isAr = lang === 'ar';
  const [mapActiveId, setMapActiveId] = useState(store.countries[0]?.id || 'usa');
  const [focusFilter, setFocusFilter] = useState<'all' | DomainScope>('all');

  const selected = selectedId ? store.countries.find((c) => c.id === selectedId) : undefined;

  if (selected) {
    const BackIcon = isAr ? ArrowRight : ArrowLeft;
    const relatedCompanies = store.companies.filter(
      (co) => selected.manufacturers.includes(co.id) || co.countryId === selected.id
    );

    return (
      <article className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        <button
          type="button"
          onClick={() => onSelect(undefined)}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-blue-700 dark:hover:text-sky-400 cursor-pointer"
        >
          <BackIcon className="w-4 h-4" />
          <span>{isAr ? 'العودة إلى موسوعة الدول' : 'Back to Nations Directory'}</span>
        </button>

        <header className="space-y-4 border-b border-slate-200 dark:border-slate-800 pb-6">
          <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
            {selected.code} · {selected.region[lang]} · {selected.activeSpaceAgency}
            {selected.firstOrbitalYear ? ` · ${isAr ? 'أول إطلاق مداري:' : 'First Orbital:'} ${selected.firstOrbitalYear}` : ''}
          </p>
          <h1 className="text-3xl md:text-4xl font-serif font-semibold text-slate-900 dark:text-slate-100">
            {selected.name[lang]}
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
            {selected.overview[lang]}
          </p>
        </header>

        <div className="aspect-[16/9] max-h-[500px] overflow-hidden">
          <VerifiedImage
            imageKey={selected.imageKey}
            alt={selected.name[lang]}
            lang={lang}
            onZoom={onZoom}
            showCaption
            priority
            className="w-full h-full flex flex-col"
            imgClassName="w-full h-full object-cover rounded-sm"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-8 text-sm md:text-base leading-relaxed text-slate-700 dark:text-slate-300">
            <section className="space-y-2.5">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                {isAr ? 'تاريخ تطور الصناعة الصاروخية والفضائية' : 'Industry & Spaceflight History'}
              </h2>
              <p>{selected.history[lang]}</p>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 space-y-3">
                <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  {isAr ? 'المؤسسات البحثية والصناعية' : 'Research & Industrial Institutions'}
                </h3>
                <ul className="space-y-1.5 text-sm list-disc ps-5 text-slate-600 dark:text-slate-300">
                  {selected.institutions[lang].map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
              <div className="p-5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 space-y-3">
                <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  {isAr ? 'البرامج الفضائية الرئيسية' : 'Major Space Programs'}
                </h3>
                <ul className="space-y-1.5 text-sm list-disc ps-5 text-slate-600 dark:text-slate-300">
                  {selected.spacePrograms[lang].map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                {isAr ? 'أبرز الإنجازات الموثقة' : 'Key Verified Achievements'}
              </h2>
              <ul className="space-y-2 text-sm list-disc ps-5 text-slate-700 dark:text-slate-300">
                {selected.achievements[lang].map((a) => <li key={a}>{a}</li>)}
              </ul>
            </section>

            {relatedCompanies.length > 0 && (
              <section className="space-y-4">
                <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                  {isAr ? 'الشركات والوكالات المصنعة في الموسوعة' : 'Linked Manufacturers & Agencies'}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {relatedCompanies.map((co) => (
                    <button
                      key={co.id}
                      type="button"
                      onClick={() => onNavigate({ view: 'companies', id: co.id })}
                      className="text-start p-4 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 hover:border-blue-600 dark:hover:border-sky-400 transition-colors cursor-pointer"
                    >
                      <p className="text-xs font-mono text-slate-500 dark:text-slate-400">{co.founded}</p>
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-0.5">{co.name}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 truncate">{co.majorPrograms[lang].join(' · ')}</p>
                    </button>
                  ))}
                </div>
              </section>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5 space-y-4 text-xs">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {isAr ? 'بيانات رسمية' : 'Official Profile'}
              </h3>
              <dl className="divide-y divide-slate-200 dark:divide-slate-800">
                <div className="py-2.5 flex justify-between gap-2">
                  <dt className="text-slate-500 dark:text-slate-400">{isAr ? 'الوكالة الفضائية' : 'Space Agency'}</dt>
                  <dd className="font-mono text-slate-900 dark:text-slate-100">{selected.activeSpaceAgency}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-2">
                  <dt className="text-slate-500 dark:text-slate-400">{isAr ? 'أول إطلاق مداري مستقل' : 'First Orbital Launch'}</dt>
                  <dd className="font-mono text-slate-900 dark:text-slate-100 tabular-nums">
                    {selected.firstOrbitalYear || (isAr ? 'برامج بحثية وتعاونية' : 'Developing / Sub-orbital')}
                  </dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-slate-500 dark:text-slate-400 mb-1">{isAr ? 'المجالات الموثقة' : 'Documented Focus'}</dt>
                  <dd className="text-slate-900 dark:text-slate-100 font-medium">
                    {selected.domainFocus.map((d) => domainLabel(d, lang)).join(' · ')}
                  </dd>
                </div>
              </dl>
              <a
                href={selected.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium text-white bg-slate-900 hover:bg-blue-700 dark:bg-sky-500 dark:text-slate-950 rounded-md transition-colors"
              >
                <span>{isAr ? 'الموقع الرسمي للوكالة' : 'Official Agency Website'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5 space-y-3 text-xs">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {isAr ? 'الأنواع والتصنيفات المعروفة' : 'Known Categories'}
              </h3>
              <ul className="space-y-1.5 list-disc ps-4 text-slate-600 dark:text-slate-300">
                {selected.knownCategories[lang].map((k) => <li key={k}>{k}</li>)}
              </ul>
            </div>

            <div className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5 space-y-2.5 text-xs">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {isAr ? 'المراجع العلمية والإعلامية' : 'Verified Sources'}
              </h3>
              {selected.references.map((r) => (
                <a key={r.id} href={r.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-blue-700 dark:text-sky-400 hover:underline">
                  <span>{r.title} — {r.organization}</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              ))}
              <p className="text-[11px] font-mono text-slate-400 pt-2">{isAr ? 'آخر تحديث:' : 'Last updated:'} {selected.lastUpdated}</p>
            </div>
          </aside>
        </div>
      </article>
    );
  }

  const filtered = store.countries.filter((c) => focusFilter === 'all' || c.domainFocus.includes(focusFilter));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <header className="space-y-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <p className="text-xs font-mono text-blue-700 dark:text-sky-400 uppercase tracking-wider">
          {isAr ? 'الأطلس العالمي · 16 دولة ووكالة فضاء' : 'Global Atlas · 16 Nations & Agencies'}
        </p>
        <h1 className="text-3xl md:text-4xl font-serif font-semibold text-slate-900 dark:text-slate-100">
          {isAr ? 'موسوعة الدول المصنعة وبرامج الفضاء' : 'Nations & Space Programs Directory'}
        </h1>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {(['all', 'space', 'civil', 'research', 'defense'] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFocusFilter(f)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                focusFilter === f
                  ? 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {f === 'all' ? (isAr ? `الكل (${store.countries.length})` : `All (${store.countries.length})`) : domainLabel(f, lang)}
            </button>
          ))}
        </div>
      </header>

      <WorldMap
        countries={store.countries}
        selectedId={mapActiveId}
        onSelect={setMapActiveId}
        onOpenCountry={(id) => onSelect(id)}
        lang={lang}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filtered.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => onSelect(c.id)}
            className="text-start group cursor-pointer border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 hover:border-blue-600/60 dark:hover:border-sky-400/60 transition-colors flex flex-col"
          >
            <div className="aspect-[16/10] w-full overflow-hidden">
              <VerifiedImage imageKey={c.imageKey} alt={c.name[lang]} lang={lang} className="w-full h-full" />
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between gap-2">
              <div>
                <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                  {c.code} · {c.activeSpaceAgency}{c.firstOrbitalYear ? ` · ${c.firstOrbitalYear}` : ''}
                </p>
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100 mt-1 group-hover:text-blue-700 dark:group-hover:text-sky-400 transition-colors">
                  {c.name[lang]}
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
                  {c.overview[lang]}
                </p>
              </div>
              <span className="text-xs font-medium text-blue-700 dark:text-sky-400 pt-2 border-t border-slate-100 dark:border-slate-800">
                {isAr ? 'عرض الملف الكامل ←' : 'Open Profile →'}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
