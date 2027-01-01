import React from 'react';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { VerifiedImage, type LightboxPayload } from '../components/VerifiedImage';
import type { EncyclopediaStore, Language } from '../types/encyclopedia';

interface ScientistsViewProps {
  store: EncyclopediaStore;
  selectedId?: string;
  onSelect: (id?: string) => void;
  lang: Language;
  onZoom: (payload: LightboxPayload) => void;
}

export const ScientistsView: React.FC<ScientistsViewProps> = ({ store, selectedId, onSelect, lang, onZoom }) => {
  const isAr = lang === 'ar';
  const selected = selectedId ? store.scientists.find((s) => s.id === selectedId) : undefined;

  if (selected) {
    const BackIcon = isAr ? ArrowRight : ArrowLeft;
    return (
      <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        <button
          type="button"
          onClick={() => onSelect(undefined)}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-blue-700 dark:hover:text-sky-400 cursor-pointer"
        >
          <BackIcon className="w-4 h-4" />
          <span>{isAr ? 'العودة إلى موسوعة العلماء والمهندسين' : 'Back to Scientists & Pioneers'}</span>
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start border-b border-slate-200 dark:border-slate-800 pb-10">
          <div className="md:col-span-4 aspect-[3/4] overflow-hidden rounded-sm border border-slate-200 dark:border-slate-800">
            <VerifiedImage
              imageKey={selected.imageKey}
              alt={selected.name[lang]}
              lang={lang}
              onZoom={onZoom}
              showCaption
              priority
              className="w-full h-full flex flex-col"
              imgClassName="w-full h-full object-cover object-top"
            />
          </div>

          <div className="md:col-span-8 space-y-5">
            <p className="text-xs font-mono text-blue-700 dark:text-sky-400 tabular-nums">
              {selected.nationality[lang]} · {selected.birthYear}–{selected.deathYear || (isAr ? 'الحاضر' : 'Present')}
            </p>
            <h1 className="text-3xl md:text-4xl font-serif font-semibold text-slate-900 dark:text-slate-100">
              {selected.name[lang]}
            </h1>
            <p className="text-base font-medium text-slate-700 dark:text-slate-300">
              {selected.specialty[lang]}
            </p>
            <p className="text-sm md:text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {selected.educationAndCareer[lang]}
            </p>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                {isAr ? 'أبرز الإنجازات الموثقة' : 'Key Verified Achievements'}
              </h2>
              <ul className="space-y-2 text-sm list-disc ps-5 text-slate-700 dark:text-slate-300">
                {selected.achievements[lang].map((a) => <li key={a}>{a}</li>)}
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                {isAr ? 'المساهمات في تطور علوم الصواريخ والفضاء' : 'Lasting Contributions to Rocket Science'}
              </h2>
              <p className="text-sm md:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {selected.contributions[lang]}
              </p>
            </div>

            <div className="pt-4 flex flex-wrap gap-3 text-xs">
              {selected.references.map((r) => (
                <a key={r.id} href={r.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-blue-700 dark:text-sky-400 hover:underline">
                  <span>{r.title} — {r.organization}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <header className="space-y-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <p className="text-xs font-mono text-blue-700 dark:text-sky-400 uppercase tracking-wider">
          {isAr ? 'الأرشيف التاريخي · 10 رواد وعلماء' : 'Historical Archive · 10 Pioneers'}
        </p>
        <h1 className="text-3xl md:text-4xl font-serif font-semibold text-slate-900 dark:text-slate-100">
          {isAr ? 'العلماء والمهندسون الرواد في علوم الصواريخ' : 'Pioneering Rocket Scientists & Engineers'}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          {isAr
            ? 'سير موثقة مع صور أرشيفية حقيقية من Wikimedia Commons وNASA لأبرز الشخصيات التي أسست علم الملاحة الفضائية والدفع الصاروخي.'
            : 'Documented biographies and archival portraits from NASA and Wikimedia Commons honoring the foundational minds of astronautics and propulsion.'}
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {store.scientists.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => onSelect(s.id)}
            className="text-start group cursor-pointer border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 hover:border-blue-600/60 dark:hover:border-sky-400/60 transition-colors flex flex-col"
          >
            <div className="aspect-[3/4] w-full overflow-hidden bg-slate-200 dark:bg-slate-800">
              <VerifiedImage
                imageKey={s.imageKey}
                alt={s.name[lang]}
                lang={lang}
                className="w-full h-full"
                imgClassName="w-full h-full object-cover object-top"
              />
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between gap-1.5">
              <div>
                <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                  {s.birthYear}–{s.deathYear || ''}
                </p>
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100 mt-0.5 group-hover:text-blue-700 dark:group-hover:text-sky-400 transition-colors">
                  {s.name[lang]}
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{s.nationality[lang]}</p>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800 truncate">
                {s.specialty[lang]}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
