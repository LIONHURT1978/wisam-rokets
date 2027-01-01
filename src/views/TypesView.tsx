import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { VerifiedImage, type LightboxPayload } from '../components/VerifiedImage';
import { EducationalDiagram } from '../components/EducationalDiagrams';
import { domainLabel, knowledgeLevelLabel } from '../lib/i18n';
import type { DomainScope, EncyclopediaStore, Language } from '../types/encyclopedia';

interface TypesViewProps {
  store: EncyclopediaStore;
  selectedId?: string;
  onSelect: (id?: string) => void;
  lang: Language;
  onZoom: (payload: LightboxPayload) => void;
}

export const TypesView: React.FC<TypesViewProps> = ({ store, selectedId, onSelect, lang, onZoom }) => {
  const isAr = lang === 'ar';
  const [domainFilter, setDomainFilter] = useState<'all' | DomainScope>('all');

  const selected = selectedId ? store.rocketTypes.find((r) => r.id === selectedId) : undefined;

  if (selected) {
    const BackIcon = isAr ? ArrowRight : ArrowLeft;
    const diagramKind =
      selected.diagramType === 'orbital' || selected.diagramType === 'satellite'
        ? 'anatomy'
        : selected.diagramType === 'sounding'
          ? 'newton'
          : 'trajectory';

    return (
      <article className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        <button
          type="button"
          onClick={() => onSelect(undefined)}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-blue-700 dark:hover:text-sky-400 cursor-pointer"
        >
          <BackIcon className="w-4 h-4" />
          <span>{isAr ? 'العودة إلى موسوعة أنواع الصواريخ' : 'Back to Rocket Classifications'}</span>
        </button>

        <header className="space-y-4 border-b border-slate-200 dark:border-slate-800 pb-8">
          <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
            {String(selected.order).padStart(2, '0')} · {domainLabel(selected.domain, lang)} · {knowledgeLevelLabel(selected.knowledgeLevel, lang)} · {isAr ? 'آخر تحديث:' : 'Updated:'} {selected.lastUpdated}
          </p>
          <h1 className="text-3xl md:text-4xl font-serif font-semibold text-slate-900 dark:text-slate-100">
            {selected.title[lang]}
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
            {selected.subtitle[lang]}
          </p>
        </header>

        {/* Lead real documented photograph */}
        <div className="aspect-[16/9] max-h-[520px] w-full overflow-hidden">
          <VerifiedImage
            imageKey={selected.imageKey}
            alt={selected.title[lang]}
            lang={lang}
            onZoom={onZoom}
            showCaption
            priority
            className="w-full h-full flex flex-col"
            imgClassName="w-full h-full object-cover rounded-sm"
          />
        </div>

        {/* Academic content & specifications grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-10 text-base leading-relaxed text-slate-700 dark:text-slate-300">
            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                {isAr ? 'التعريف العلمي' : 'Scientific Definition'}
              </h2>
              <p>{selected.definition[lang]}</p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                {isAr ? 'تاريخ النشأة والتطور' : 'Historical Evolution'}
              </h2>
              <p>{selected.history[lang]}</p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                {isAr ? 'المبادئ الفيزيائية العامة لعمله' : 'General Physical Principles'}
              </h2>
              <p>{selected.physicsPrinciples[lang]}</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                {isAr ? 'المكونات الرئيسية ووظيفة كل مكون (على المستوى التعليمي)' : 'Main Conceptual Components & Roles'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {selected.mainComponents.map((comp, idx) => (
                  <div key={comp.name.en} className="p-4 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50">
                    <p className="text-xs font-mono text-blue-700 dark:text-sky-400 mb-1">0{idx + 1}</p>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">{comp.name[lang]}</h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">{comp.function[lang]}</p>
                  </div>
                ))}
              </div>
            </section>

            <EducationalDiagram kind={diagramKind} lang={lang} />

            <section className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="p-5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 space-y-3">
                <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  {isAr ? 'المزايا العلمية والتطبيقية' : 'Key Advantages'}
                </h3>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300 list-disc ps-5">
                  {selected.advantages[lang].map((a) => <li key={a}>{a}</li>)}
                </ul>
              </div>
              <div className="p-5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 space-y-3">
                <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  {isAr ? 'القيود والتحديات' : 'Limitations & Constraints'}
                </h3>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300 list-disc ps-5">
                  {selected.limitations[lang].map((l) => <li key={l}>{l}</li>)}
                </ul>
              </div>
            </section>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5 space-y-4">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 border-b border-slate-200 dark:border-slate-800 pb-2.5">
                {isAr ? 'التصنيف والخصائص العامة' : 'General Classification'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{selected.classification[lang]}</p>
              <dl className="divide-y divide-slate-200 dark:divide-slate-800 text-xs">
                <div className="py-2.5 flex justify-between gap-2">
                  <dt className="text-slate-500 dark:text-slate-400">{isAr ? 'الحقبة الزمنية' : 'Operational Era'}</dt>
                  <dd className="font-mono text-slate-900 dark:text-slate-100 tabular-nums">{selected.generalSpecs.typicalEra}</dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-slate-500 dark:text-slate-400 mb-0.5">{isAr ? 'بيئة التشغيل الرئيسية' : 'Primary Medium'}</dt>
                  <dd className="text-slate-900 dark:text-slate-100 font-medium">{selected.generalSpecs.primaryMedium[lang]}</dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-slate-500 dark:text-slate-400 mb-0.5">{isAr ? 'فئة التوجيه (مفاهيمي)' : 'Guidance Class'}</dt>
                  <dd className="text-slate-900 dark:text-slate-100 font-medium">{selected.generalSpecs.guidanceClass[lang]}</dd>
                </div>
                <div className="py-2.5">
                  <dt className="text-slate-500 dark:text-slate-400 mb-0.5">{isAr ? 'فئة الدفع (نظري)' : 'Propulsion Concept'}</dt>
                  <dd className="text-slate-900 dark:text-slate-100 font-medium">{selected.generalSpecs.propulsionClass[lang]}</dd>
                </div>
              </dl>
            </div>

            <div className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5 space-y-3">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {isAr ? 'الاستخدامات والتطبيقات' : 'Documented Uses'}
              </h3>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300 list-disc ps-4">
                {selected.uses[lang].map((u) => <li key={u}>{u}</li>)}
              </ul>
            </div>

            <div className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5 space-y-3">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {isAr ? 'التقنيات العلمية المستخدمة' : 'Key Technologies'}
              </h3>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300 list-disc ps-4">
                {selected.technologies[lang].map((tech) => <li key={tech}>{tech}</li>)}
              </ul>
            </div>

            <div className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5 space-y-3">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {isAr ? 'المراجع والمصادر الموثقة' : 'Authoritative References'}
              </h3>
              <ul className="space-y-2.5 text-xs">
                {selected.references.map((ref) => (
                  <li key={ref.id}>
                    <a href={ref.url} target="_blank" rel="noopener noreferrer" className="text-blue-700 dark:text-sky-400 hover:underline inline-flex items-start gap-1">
                      <span>{ref.title} — {ref.organization}{ref.year ? ` (${ref.year})` : ''}</span>
                      <ExternalLink className="w-3 h-3 mt-0.5 shrink-0" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {isAr
                ? 'ملاحظة علمية: هذا المقال مخصص للتوثيق التعليمي والأكاديمي والتاريخي فقط، ولا يتضمن أي وصفات وقود أو تعليمات تصنيع أو حسابات تشغيلية.'
                : 'Editorial Note: Strictly educational, scientific, and historical. No fabrication steps, propellant recipes, or actionable weapon engineering data are included.'}
            </div>
          </aside>
        </div>
      </article>
    );
  }

  const filtered = store.rocketTypes.filter((rt) => domainFilter === 'all' || rt.domain === domainFilter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <header className="space-y-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <p className="text-xs font-mono text-blue-700 dark:text-sky-400 uppercase tracking-wider">
          {isAr ? 'الموسوعة العلمية · 12 قسماً تخصصياً' : 'Scientific Archive · 12 Dedicated Categories'}
        </p>
        <h1 className="text-3xl md:text-4xl font-serif font-semibold text-slate-900 dark:text-slate-100">
          {isAr ? 'موسوعة أنواع وتصنيفات الصواريخ' : 'Encyclopedia of Rocket & Missile Classifications'}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          {isAr
            ? 'اختر أي تصنيف لفتح صفحته المرجعية الكاملة التي تشمل التعريف العلمي، التاريخ، المبادئ الفيزيائية، المكونات التعليمية، الصور الحقيقية الموثقة، والمراجع العالمية.'
            : 'Select any category to explore its full reference article including scientific definition, history, general physics, educational components, verified photography, and global references.'}
        </p>

        <div className="flex flex-wrap gap-1.5 pt-2">
          {([
            { id: 'all', label: isAr ? `الكل (${store.rocketTypes.length})` : `All (${store.rocketTypes.length})` },
            { id: 'space', label: domainLabel('space', lang) },
            { id: 'civil', label: domainLabel('civil', lang) },
            { id: 'research', label: domainLabel('research', lang) },
            { id: 'defense', label: domainLabel('defense', lang) },
          ] as const).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setDomainFilter(tab.id)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                domainFilter === tab.id
                  ? 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((rt) => (
          <article
            key={rt.id}
            onClick={() => onSelect(rt.id)}
            className="group cursor-pointer border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 hover:border-blue-600/60 dark:hover:border-sky-400/60 transition-colors flex flex-col"
          >
            <div className="aspect-[16/10] overflow-hidden">
              <VerifiedImage imageKey={rt.imageKey} alt={rt.title[lang]} lang={lang} className="w-full h-full" />
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between gap-3">
              <div>
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-1.5">
                  {String(rt.order).padStart(2, '0')} · {domainLabel(rt.domain, lang)} · {knowledgeLevelLabel(rt.knowledgeLevel, lang)}
                </p>
                <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-sky-400 transition-colors">
                  {rt.title[lang]}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed line-clamp-3">
                  {rt.definition[lang]}
                </p>
              </div>
              <p className="text-xs font-medium text-blue-700 dark:text-sky-400 pt-2 border-t border-slate-100 dark:border-slate-800">
                {isAr ? 'فتح الصفحة العلمية الكاملة ←' : 'Open Full Reference Article →'}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
