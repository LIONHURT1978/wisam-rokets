import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { VerifiedImage, type LightboxPayload } from '../components/VerifiedImage';
import { EducationalDiagram, type DiagramKind } from '../components/EducationalDiagrams';
import { knowledgeLevelLabel } from '../lib/i18n';
import type { EncyclopediaStore, KnowledgeLevel, Language } from '../types/encyclopedia';

interface ScienceViewProps {
  store: EncyclopediaStore;
  selectedId?: string;
  onSelect: (id?: string) => void;
  lang: Language;
  onZoom: (payload: LightboxPayload) => void;
}

export const ScienceView: React.FC<ScienceViewProps> = ({ store, selectedId, onSelect, lang, onZoom }) => {
  const isAr = lang === 'ar';
  const [levelFilter, setLevelFilter] = useState<'all' | KnowledgeLevel>('all');
  const active = store.scienceModules.find((m) => m.id === selectedId) || store.scienceModules[0];

  const diagramMap: Record<string, DiagramKind> = {
    newton: 'newton',
    propulsion: 'propulsion',
    staging: 'anatomy',
    aerodynamics: 'trajectory',
    gnc: 'gnc',
    ecosystem: 'ecosystem',
  };

  const filtered = store.scienceModules.filter((m) => levelFilter === 'all' || m.knowledgeLevel === levelFilter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <header className="space-y-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <p className="text-xs font-mono text-blue-700 dark:text-sky-400 uppercase tracking-wider">
          {isAr ? 'القسم الأكاديمي والهندسي · عرض نظري غير تنفيذي' : 'Academic Reference · Theoretical & Conceptual'}
        </p>
        <h1 className="text-3xl md:text-4xl font-serif font-semibold text-slate-900 dark:text-slate-100">
          {isAr ? 'الموسوعة العلمية والهندسية لعلوم الصواريخ' : 'Aerospace Science & Engineering Encyclopedia'}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          {isAr
            ? 'شرح أكاديمي منظم لقوانين الحركة والزخم، الديناميكا الهوائية، أنظمة الدفع، المواد، التوجيه والملاحة والتحكم، الاتصالات، الاختبارات، والسلامة والموثوقية دون أي وصفات تصنيع أو معادلات تطبيقية للأسلحة.'
            : 'Structured academic modules covering Newton’s laws, momentum, aerodynamics, propulsion theory, spacecraft materials, GNC, telemetry, cleanroom qualification, and reliability governance.'}
        </p>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {(['all', 'foundational', 'intermediate', 'academic'] as const).map((lv) => (
            <button
              key={lv}
              type="button"
              onClick={() => setLevelFilter(lv)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                levelFilter === lv
                  ? 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {lv === 'all' ? (isAr ? 'جميع المستويات' : 'All Levels') : knowledgeLevelLabel(lv, lang)}
            </button>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="lg:col-span-4 space-y-2">
          {filtered.map((m) => {
            const isActive = m.id === active.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => onSelect(m.id)}
                className={`w-full text-start p-4 border transition-colors cursor-pointer ${
                  isActive
                    ? 'border-blue-700 dark:border-sky-400 bg-white dark:bg-slate-900'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 hover:border-slate-400 dark:hover:border-slate-600'
                }`}
              >
                <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  {String(m.order).padStart(2, '0')} · {knowledgeLevelLabel(m.knowledgeLevel, lang)}
                </p>
                <h3 className={`text-sm font-semibold mt-1 ${isActive ? 'text-blue-700 dark:text-sky-400' : 'text-slate-900 dark:text-slate-100'}`}>
                  {m.title[lang]}
                </h3>
              </button>
            );
          })}
        </aside>

        <article className="lg:col-span-8 space-y-8">
          <div className="aspect-[16/9] max-h-[420px] overflow-hidden rounded-sm border border-slate-200 dark:border-slate-800">
            <VerifiedImage
              imageKey={active.imageKey}
              alt={active.title[lang]}
              lang={lang}
              onZoom={onZoom}
              showCaption
              className="w-full h-full flex flex-col"
            />
          </div>

          <div className="space-y-4">
            <p className="text-xs font-mono text-blue-700 dark:text-sky-400">
              {String(active.order).padStart(2, '0')} · {knowledgeLevelLabel(active.knowledgeLevel, lang)} · {active.lastUpdated}
            </p>
            <h2 className="text-2xl md:text-3xl font-serif font-semibold text-slate-900 dark:text-slate-100">
              {active.title[lang]}
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">{active.summary[lang]}</p>
            <p className="text-base text-slate-800 dark:text-slate-200 leading-loose border-t border-slate-200 dark:border-slate-800 pt-5">
              {active.content[lang]}
            </p>
          </div>

          <div className="p-5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 space-y-3">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {isAr ? 'المفاهيم العلمية المحورية' : 'Core Scientific Concepts'}
            </h3>
            <ul className="space-y-1.5 text-sm list-disc ps-5 text-slate-600 dark:text-slate-300">
              {active.keyConcepts[lang].map((kc) => <li key={kc}>{kc}</li>)}
            </ul>
          </div>

          {active.diagramKey && diagramMap[active.diagramKey] && (
            <EducationalDiagram kind={diagramMap[active.diagramKey]} lang={lang} />
          )}

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-4 text-xs">
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              {isAr ? 'المراجع:' : 'Sources:'}
            </span>
            {active.references.map((r) => (
              <a key={r.id} href={r.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-blue-700 dark:text-sky-400 hover:underline">
                <span>{r.title} ({r.organization})</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            ))}
          </div>
        </article>
      </div>

      {/* Extra interactive conceptual diagrams gallery */}
      <section className="space-y-6 pt-8 border-t border-slate-200 dark:border-slate-800">
        <h2 className="text-2xl font-serif font-semibold text-slate-900 dark:text-slate-100">
          {isAr ? 'مكتبة المخططات العلمية التفاعلية' : 'Interactive Scientific Diagrams'}
        </h2>
        <EducationalDiagram kind="propulsion" lang={lang} />
        <EducationalDiagram kind="trajectory" lang={lang} />
        <EducationalDiagram kind="gnc" lang={lang} />
      </section>
    </div>
  );
};
