import React from 'react';
import { ExternalLink } from 'lucide-react';
import { VerifiedImage, type LightboxPayload } from '../components/VerifiedImage';
import { knowledgeLevelLabel } from '../lib/i18n';
import type { EncyclopediaStore, Language } from '../types/encyclopedia';

interface ReferencesViewProps {
  store: EncyclopediaStore;
  lang: Language;
  onZoom: (payload: LightboxPayload) => void;
}

export const ReferencesView: React.FC<ReferencesViewProps> = ({ store, lang, onZoom }) => {
  const isAr = lang === 'ar';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <header className="space-y-3 border-b border-slate-200 dark:border-slate-800 pb-6">
        <p className="text-xs font-mono text-blue-700 dark:text-sky-400 uppercase tracking-wider">
          {isAr ? 'المؤسسات البحثية والوكالات الرسمية المعتمدة' : 'Authoritative Global Sources'}
        </p>
        <h1 className="text-3xl md:text-4xl font-serif font-semibold text-slate-900 dark:text-slate-100">
          {isAr ? 'المصادر والمراجع العالمية والأبحاث المنشورة' : 'Global References & Published Research'}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          {isAr
            ? 'تعتمد الموسوعة حصراً على مصادر علمية ورسمية موثقة بما يشمل NASA وESA وJAXA وISRO ومكتب الأمم المتحدة لشؤون الفضاء الخارجي وAIAA وIEEE وBritannica.'
            : 'This encyclopedia cites exclusively verifiable institutional sources including NASA, ESA, JAXA, ISRO, UNOOSA, AIAA, IEEE, Smithsonian NASM, and Encyclopaedia Britannica.'}
        </p>
      </header>

      <section className="space-y-5">
        <h2 className="text-2xl font-serif font-semibold text-slate-900 dark:text-slate-100">
          {isAr ? 'المؤسسات المرجعية العالمية' : 'Institutional Reference Directory'}
        </h2>
        <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50">
          <table className="w-full text-sm text-start border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-xs font-mono text-slate-500 dark:text-slate-400">
                <th className="py-3 px-4 text-start">{isAr ? 'المرجع' : 'Source Title'}</th>
                <th className="py-3 px-4 text-start">{isAr ? 'المؤسسة' : 'Organization'}</th>
                <th className="py-3 px-4 text-start">{isAr ? 'السنة' : 'Year'}</th>
                <th className="py-3 px-4 text-start">{isAr ? 'الرابط' : 'Portal'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {store.globalReferences.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                  <td className="py-3.5 px-4 font-medium text-slate-900 dark:text-slate-100">{r.title}</td>
                  <td className="py-3.5 px-4 text-slate-600 dark:text-slate-400">{r.organization}</td>
                  <td className="py-3.5 px-4 font-mono tabular-nums text-slate-500">{r.year || '—'}</td>
                  <td className="py-3.5 px-4">
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 dark:text-sky-400 hover:underline"
                    >
                      <span>{isAr ? 'زيارة الموقع' : 'Open'}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-serif font-semibold text-slate-900 dark:text-slate-100">
          {isAr ? 'التقارير والأوراق العلمية المنشورة' : 'Featured Institutional Reports'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {store.researchReports.map((rep) => (
            <article key={rep.id} className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 flex flex-col">
              <div className="aspect-[16/9] overflow-hidden">
                <VerifiedImage imageKey={rep.imageKey} alt={rep.title[lang]} lang={lang} onZoom={onZoom} className="w-full h-full" />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-1.5">
                    {rep.organization} · {rep.year} · {knowledgeLevelLabel(rep.knowledgeLevel, lang)}
                  </p>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                    {rep.title[lang]}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                    {rep.summary[lang]}
                  </p>
                </div>
                <a
                  href={rep.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 dark:text-sky-400 hover:underline pt-2 border-t border-slate-100 dark:border-slate-800"
                >
                  <span>{isAr ? 'فتح التقرير الرسمي' : 'Read Official Source'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
