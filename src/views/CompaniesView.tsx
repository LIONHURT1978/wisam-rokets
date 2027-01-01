import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, Building2 } from 'lucide-react';
import { VerifiedImage, type LightboxPayload } from '../components/VerifiedImage';
import { companyTypeLabel } from '../lib/i18n';
import type { ActiveRoute, CompanyProfile, EncyclopediaStore, Language } from '../types/encyclopedia';

interface CompaniesViewProps {
  store: EncyclopediaStore;
  selectedId?: string;
  onSelect: (id?: string) => void;
  onNavigate: (r: ActiveRoute) => void;
  lang: Language;
  onZoom: (payload: LightboxPayload) => void;
}

export const CompaniesView: React.FC<CompaniesViewProps> = ({
  store,
  selectedId,
  onSelect,
  onNavigate,
  lang,
  onZoom,
}) => {
  const isAr = lang === 'ar';
  const [typeFilter, setTypeFilter] = useState<'all' | CompanyProfile['type']>('all');
  const selected = selectedId ? store.companies.find((c) => c.id === selectedId) : undefined;

  if (selected) {
    const BackIcon = isAr ? ArrowRight : ArrowLeft;
    return (
      <article className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        <button
          type="button"
          onClick={() => onSelect(undefined)}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-blue-700 dark:hover:text-sky-400 cursor-pointer"
        >
          <BackIcon className="w-4 h-4" />
          <span>{isAr ? 'العودة إلى دليل الشركات والمؤسسات' : 'Back to Manufacturers Directory'}</span>
        </button>

        <header className="flex flex-col md:flex-row md:items-center gap-6 border-b border-slate-200 dark:border-slate-800 pb-8">
          <div className="w-16 h-16 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 flex items-center justify-center font-mono font-bold text-lg text-slate-900 dark:text-sky-400 shrink-0">
            {selected.acronym || selected.name.slice(0, 3).toUpperCase()}
          </div>
          <div className="space-y-2">
            <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
              {companyTypeLabel(selected.type, lang)} · {isAr ? 'تأسست:' : 'Founded:'} {selected.founded} · {selected.countryName[lang]}
            </p>
            <h1 className="text-3xl md:text-4xl font-serif font-semibold text-slate-900 dark:text-slate-100">
              {selected.name}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400">{selected.headquarters[lang]}</p>
          </div>
        </header>

        <div className="aspect-[16/9] max-h-[500px] overflow-hidden">
          <VerifiedImage
            imageKey={selected.imageKey}
            alt={selected.name}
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
            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                {isAr ? 'نبذة تاريخية' : 'Historical Overview'}
              </h2>
              <p>{selected.history[lang]}</p>
            </section>

            <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 space-y-3">
                <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  {isAr ? 'مجالات التخصص' : 'Core Specialties'}
                </h3>
                <ul className="space-y-2 text-sm list-disc ps-5 text-slate-600 dark:text-slate-300">
                  {selected.specialties[lang].map((sp) => <li key={sp}>{sp}</li>)}
                </ul>
              </div>
              <div className="p-5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 space-y-3">
                <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  {isAr ? 'أبرز البرامج والمشروعات' : 'Major Programs & Launchers'}
                </h3>
                <ul className="space-y-2 text-sm list-disc ps-5 text-slate-600 dark:text-slate-300">
                  {selected.majorPrograms[lang].map((mp) => <li key={mp}>{mp}</li>)}
                </ul>
              </div>
            </section>
          </div>

          <aside className="lg:col-span-4 space-y-6 text-xs">
            <div className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5 space-y-4">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-blue-700 dark:text-sky-400" />
                <span>{isAr ? 'المعلومات الرسمية' : 'Official Directory Data'}</span>
              </h3>
              <dl className="divide-y divide-slate-200 dark:divide-slate-800">
                <div className="py-2.5 flex justify-between gap-2">
                  <dt className="text-slate-500 dark:text-slate-400">{isAr ? 'تاريخ التأسيس' : 'Founded'}</dt>
                  <dd className="font-mono text-slate-900 dark:text-slate-100 tabular-nums">{selected.founded}</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-2">
                  <dt className="text-slate-500 dark:text-slate-400">{isAr ? 'الدولة' : 'Country'}</dt>
                  <dd>
                    <button
                      type="button"
                      onClick={() => onNavigate({ view: 'countries', id: selected.countryId })}
                      className="text-blue-700 dark:text-sky-400 hover:underline font-medium cursor-pointer"
                    >
                      {selected.countryName[lang]}
                    </button>
                  </dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-slate-500 dark:text-slate-400 mb-0.5">{isAr ? 'المقر الرئيسي' : 'Headquarters'}</dt>
                  <dd className="text-slate-900 dark:text-slate-100">{selected.headquarters[lang]}</dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-slate-500 dark:text-slate-400 mb-0.5">{isAr ? 'وسائل الاتصال المنشورة رسمياً' : 'Published Official Contact'}</dt>
                  <dd className="text-slate-900 dark:text-slate-100 break-all">{selected.officialContact}</dd>
                </div>
              </dl>
              <a
                href={selected.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium text-white bg-slate-900 hover:bg-blue-700 dark:bg-sky-500 dark:text-slate-950 rounded-md transition-colors"
              >
                <span>{isAr ? 'الموقع الإلكتروني الرسمي' : 'Official Corporate Website'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5 space-y-2.5">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {isAr ? 'المصادر والروابط الرسمية' : 'References & Sources'}
              </h3>
              {selected.references.map((r) => (
                <a key={r.id} href={r.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-blue-700 dark:text-sky-400 hover:underline">
                  <span>{r.title}</span>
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

  const filtered = store.companies.filter((co) => typeFilter === 'all' || co.type === typeFilter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <header className="space-y-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <p className="text-xs font-mono text-blue-700 dark:text-sky-400 uppercase tracking-wider">
          {isAr ? 'الدليل الصناعي العالمي · 13 مؤسسة' : 'Global Industrial Directory · 13 Entities'}
        </p>
        <h1 className="text-3xl md:text-4xl font-serif font-semibold text-slate-900 dark:text-slate-100">
          {isAr ? 'موسوعة الشركات والمؤسسات المصنعة للصواريخ والفضاء' : 'Global Rocket & Aerospace Manufacturers'}
        </h1>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {(['all', 'commercial', 'defense_aerospace', 'space_agency', 'joint_venture'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTypeFilter(t)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                typeFilter === t
                  ? 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {t === 'all' ? (isAr ? `الكل (${store.companies.length})` : `All (${store.companies.length})`) : companyTypeLabel(t, lang)}
            </button>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((co) => (
          <button
            key={co.id}
            type="button"
            onClick={() => onSelect(co.id)}
            className="text-start group cursor-pointer border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 hover:border-blue-600/60 dark:hover:border-sky-400/60 transition-colors flex flex-col"
          >
            <div className="aspect-[16/10] w-full overflow-hidden">
              <VerifiedImage imageKey={co.imageKey} alt={co.name} lang={lang} className="w-full h-full" />
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 mb-1.5">
                  <span>{co.acronym || co.founded} · {co.countryName[lang]}</span>
                  <span className="tabular-nums">{co.founded}</span>
                </div>
                <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-sky-400 transition-colors">
                  {co.name}
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
                  {co.history[lang]}
                </p>
              </div>
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400 truncate pt-2 border-t border-slate-100 dark:border-slate-800">
                {co.majorPrograms[lang].slice(0, 3).join(' · ')}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
