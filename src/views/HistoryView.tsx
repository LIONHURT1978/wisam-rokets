import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { VerifiedImage, type LightboxPayload } from '../components/VerifiedImage';
import { EducationalDiagram } from '../components/EducationalDiagrams';
import type { EncyclopediaStore, HistoryMilestone, Language } from '../types/encyclopedia';

interface HistoryViewProps {
  store: EncyclopediaStore;
  lang: Language;
  onZoom: (payload: LightboxPayload) => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({ store, lang, onZoom }) => {
  const isAr = lang === 'ar';
  const [era, setEra] = useState<'all' | HistoryMilestone['era']>('all');

  const eras: Array<{ id: 'all' | HistoryMilestone['era']; label: string }> = [
    { id: 'all', label: isAr ? 'جميع الحقب' : 'All Eras' },
    { id: 'ancient', label: isAr ? 'الحضارات القديمة وأوروبا' : 'Ancient & Early Europe' },
    { id: 'pioneers', label: isAr ? 'عصر الرواد' : 'Early Pioneers' },
    { id: 'wwii', label: isAr ? 'الحرب العالمية الثانية' : 'WWII' },
    { id: 'cold_war', label: isAr ? 'الحرب الباردة وسباق الفضاء' : 'Cold War & Space Race' },
    { id: 'modern', label: isAr ? 'القرن 21 والمستقبل' : '21st Century & Future' },
  ];

  const items = store.history
    .filter((m) => era === 'all' || m.era === era)
    .sort((a, b) => a.year - b.year);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <header className="space-y-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <p className="text-xs font-mono text-blue-700 dark:text-sky-400 uppercase tracking-wider">
          {isAr ? 'الخط الزمني التفاعلي · 1232 – المستقبل' : 'Interactive Timeline · 1232 – Future'}
        </p>
        <h1 className="text-3xl md:text-4xl font-serif font-semibold text-slate-900 dark:text-slate-100">
          {isAr ? 'تاريخ الصواريخ حول العالم' : 'Global History of Rocketry'}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          {isAr
            ? 'رحلة تاريخية موثقة من السهام النارية الصينية وصواريخ كونغريف في أوروبا، مروراً بعصر الرواد والحرب العالمية الثانية وسباق القمر، وصولاً إلى الصواريخ القابلة لإعادة الاستخدام وبرامج القرن الحادي والعشرين.'
            : 'A documented chronicle tracing fire arrows in China, European adoption, liquid-fuel pioneers, WWII, the Cold War Space Race, and 21st-century reusable deep-space launch systems.'}
        </p>

        <div className="flex flex-wrap gap-1.5 pt-2">
          {eras.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setEra(item.id)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                era === item.id
                  ? 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      <EducationalDiagram kind="evolution" lang={lang} />

      <ol className="space-y-10">
        {items.map((m, i) => (
          <li
            key={m.id}
            className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 pb-10 border-b border-slate-200 dark:border-slate-800 items-start"
          >
            <div className="md:col-span-5 aspect-[16/10] overflow-hidden rounded-sm border border-slate-200 dark:border-slate-800">
              <VerifiedImage
                imageKey={m.imageKey}
                alt={m.title[lang]}
                lang={lang}
                onZoom={onZoom}
                className="w-full h-full"
              />
            </div>

            <div className="md:col-span-7 space-y-3">
              <p className="text-xs font-mono text-blue-700 dark:text-sky-400 tabular-nums">
                {String(i + 1).padStart(2, '0')} · {m.displayYear[lang]} · {m.region[lang]}
              </p>
              <h2 className="text-2xl font-serif font-semibold text-slate-900 dark:text-slate-100">
                {m.title[lang]}
              </h2>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {m.summary[lang]}
              </p>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800/80">
                <strong className="text-slate-900 dark:text-slate-200 font-medium">
                  {isAr ? 'الأثر التاريخي: ' : 'Historical Significance: '}
                </strong>
                {m.significance[lang]}
              </p>
              <a
                href={m.source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 dark:text-sky-400 hover:underline pt-1"
              >
                <span>{m.source.title} — {m.source.organization}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
};
