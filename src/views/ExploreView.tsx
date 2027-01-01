import React, { useState } from 'react';
import { WorldMap } from '../components/WorldMap';
import { EducationalDiagram } from '../components/EducationalDiagrams';
import { domainLabel, knowledgeLevelLabel } from '../lib/i18n';
import type { ActiveRoute, DomainScope, EncyclopediaStore, KnowledgeLevel, Language } from '../types/encyclopedia';

interface ExploreViewProps {
  store: EncyclopediaStore;
  onNavigate: (r: ActiveRoute) => void;
  lang: Language;
}

export const ExploreView: React.FC<ExploreViewProps> = ({ store, onNavigate, lang }) => {
  const isAr = lang === 'ar';
  const [mapActiveId, setMapActiveId] = useState('usa');
  const [compareA, setCompareA] = useState(store.rocketTypes[0]?.id || 'space-launch');
  const [compareB, setCompareB] = useState(store.rocketTypes[2]?.id || 'ballistic');
  const [domainFilter, setDomainFilter] = useState<'all' | DomainScope>('all');
  const [levelFilter, setLevelFilter] = useState<'all' | KnowledgeLevel>('all');

  const itemA = store.rocketTypes.find((r) => r.id === compareA) || store.rocketTypes[0];
  const itemB = store.rocketTypes.find((r) => r.id === compareB) || store.rocketTypes[1];

  const tableRows = store.countries.filter((c) => {
    if (domainFilter !== 'all' && !c.domainFocus.includes(domainFilter)) return false;
    return true;
  });

  const filteredTypes = store.rocketTypes.filter((r) => {
    if (domainFilter !== 'all' && r.domain !== domainFilter) return false;
    if (levelFilter !== 'all' && r.knowledgeLevel !== levelFilter) return false;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-14">
      <header className="space-y-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <p className="text-xs font-mono text-blue-700 dark:text-sky-400 uppercase tracking-wider">
          {isAr ? 'أدوات التحليل والمقارنة التفاعلية' : 'Interactive Exploration & Comparison'}
        </p>
        <h1 className="text-3xl md:text-4xl font-serif font-semibold text-slate-900 dark:text-slate-100">
          {isAr ? 'المقارنات العلمية والخريطة الجغرافية وجداول البيانات' : 'Comparisons, Global Map & Reference Tables'}
        </h1>
      </header>

      {/* Side-by-side category comparator */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl font-serif font-semibold text-slate-900 dark:text-slate-100">
            {isAr ? 'مقارنة عامة بين فئات الصواريخ' : 'Side-by-Side Category Comparison'}
          </h2>
          <div className="flex flex-wrap items-center gap-3">
            <select
              value={compareA}
              onChange={(e) => setCompareA(e.target.value)}
              aria-label={isAr ? 'الفئة الأولى' : 'Category A'}
              className="px-3 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100"
            >
              {store.rocketTypes.map((r) => (
                <option key={r.id} value={r.id}>{r.title[lang]}</option>
              ))}
            </select>
            <span className="text-xs font-mono text-slate-400">vs</span>
            <select
              value={compareB}
              onChange={(e) => setCompareB(e.target.value)}
              aria-label={isAr ? 'الفئة الثانية' : 'Category B'}
              className="px-3 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100"
            >
              {store.rocketTypes.map((r) => (
                <option key={r.id} value={r.id}>{r.title[lang]}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50">
          <table className="w-full text-sm text-start border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
                <th className="py-3.5 px-4 text-start text-xs font-mono text-slate-500 dark:text-slate-400 w-44">{isAr ? 'المعيار' : 'Criterion'}</th>
                <th className="py-3.5 px-4 text-start font-semibold text-blue-700 dark:text-sky-400">{itemA.title[lang]}</th>
                <th className="py-3.5 px-4 text-start font-semibold text-slate-900 dark:text-slate-100">{itemB.title[lang]}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              <tr>
                <td className="py-3 px-4 text-xs text-slate-500 dark:text-slate-400">{isAr ? 'المجال' : 'Domain'}</td>
                <td className="py-3 px-4">{domainLabel(itemA.domain, lang)}</td>
                <td className="py-3 px-4">{domainLabel(itemB.domain, lang)}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-xs text-slate-500 dark:text-slate-400">{isAr ? 'مستوى المعرفة' : 'Knowledge Level'}</td>
                <td className="py-3 px-4">{knowledgeLevelLabel(itemA.knowledgeLevel, lang)}</td>
                <td className="py-3 px-4">{knowledgeLevelLabel(itemB.knowledgeLevel, lang)}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-xs text-slate-500 dark:text-slate-400">{isAr ? 'الحقبة الزمنية' : 'Typical Era'}</td>
                <td className="py-3 px-4 font-mono tabular-nums">{itemA.generalSpecs.typicalEra}</td>
                <td className="py-3 px-4 font-mono tabular-nums">{itemB.generalSpecs.typicalEra}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-xs text-slate-500 dark:text-slate-400">{isAr ? 'بيئة التشغيل' : 'Primary Medium'}</td>
                <td className="py-3 px-4">{itemA.generalSpecs.primaryMedium[lang]}</td>
                <td className="py-3 px-4">{itemB.generalSpecs.primaryMedium[lang]}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-xs text-slate-500 dark:text-slate-400">{isAr ? 'مفهوم التوجيه' : 'Guidance Concept'}</td>
                <td className="py-3 px-4">{itemA.generalSpecs.guidanceClass[lang]}</td>
                <td className="py-3 px-4">{itemB.generalSpecs.guidanceClass[lang]}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-xs text-slate-500 dark:text-slate-400">{isAr ? 'مفهوم الدفع' : 'Propulsion Concept'}</td>
                <td className="py-3 px-4">{itemA.generalSpecs.propulsionClass[lang]}</td>
                <td className="py-3 px-4">{itemB.generalSpecs.propulsionClass[lang]}</td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-xs text-slate-500 dark:text-slate-400">{isAr ? 'المبادئ الفيزيائية' : 'Physics Summary'}</td>
                <td className="py-3 px-4 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{itemA.physicsPrinciples[lang]}</td>
                <td className="py-3 px-4 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{itemB.physicsPrinciples[lang]}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Interactive ecosystem & world map */}
      <WorldMap
        countries={store.countries}
        selectedId={mapActiveId}
        onSelect={setMapActiveId}
        onOpenCountry={(id) => onNavigate({ view: 'countries', id })}
        lang={lang}
      />

      <EducationalDiagram kind="ecosystem" lang={lang} />

      {/* Reference data tables with filters */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl font-serif font-semibold text-slate-900 dark:text-slate-100">
            {isAr ? 'جدول البيانات المرجعية حسب المجال ومستوى المعرفة' : 'Filterable Scientific Data Tables'}
          </h2>
          <div className="flex flex-wrap gap-2">
            <select
              value={domainFilter}
              onChange={(e) => setDomainFilter(e.target.value as 'all' | DomainScope)}
              className="px-3 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md"
            >
              <option value="all">{isAr ? 'جميع المجالات' : 'All Domains'}</option>
              <option value="space">{domainLabel('space', lang)}</option>
              <option value="civil">{domainLabel('civil', lang)}</option>
              <option value="research">{domainLabel('research', lang)}</option>
              <option value="defense">{domainLabel('defense', lang)}</option>
            </select>
            <select
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value as 'all' | KnowledgeLevel)}
              className="px-3 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md"
            >
              <option value="all">{isAr ? 'جميع مستويات المعرفة' : 'All Knowledge Levels'}</option>
              <option value="foundational">{knowledgeLevelLabel('foundational', lang)}</option>
              <option value="intermediate">{knowledgeLevelLabel('intermediate', lang)}</option>
              <option value="academic">{knowledgeLevelLabel('academic', lang)}</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50">
          <table className="w-full text-xs text-start border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 font-mono text-slate-500 dark:text-slate-400">
                <th className="py-3 px-4 text-start">#</th>
                <th className="py-3 px-4 text-start">{isAr ? 'التصنيف' : 'Category'}</th>
                <th className="py-3 px-4 text-start">{isAr ? 'المجال' : 'Domain'}</th>
                <th className="py-3 px-4 text-start">{isAr ? 'المستوى' : 'Level'}</th>
                <th className="py-3 px-4 text-start">{isAr ? 'الحقبة' : 'Era'}</th>
                <th className="py-3 px-4 text-start">{isAr ? 'آخر تحديث' : 'Updated'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {filteredTypes.map((r) => (
                <tr
                  key={r.id}
                  onClick={() => onNavigate({ view: 'types', id: r.id })}
                  className="hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer"
                >
                  <td className="py-3 px-4 font-mono tabular-nums text-slate-500">{String(r.order).padStart(2, '0')}</td>
                  <td className="py-3 px-4 font-semibold text-blue-700 dark:text-sky-400">{r.title[lang]}</td>
                  <td className="py-3 px-4">{domainLabel(r.domain, lang)}</td>
                  <td className="py-3 px-4">{knowledgeLevelLabel(r.knowledgeLevel, lang)}</td>
                  <td className="py-3 px-4 font-mono tabular-nums">{r.generalSpecs.typicalEra}</td>
                  <td className="py-3 px-4 font-mono tabular-nums text-slate-500">{r.lastUpdated}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 pt-4">
          {isAr ? 'الجدول الزمني لأول إطلاق مداري مستقل للدول' : 'Chronology of First Independent Orbital Launches'}
        </h3>
        <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50">
          <table className="w-full text-xs text-start border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 font-mono text-slate-500 dark:text-slate-400">
                <th className="py-3 px-4 text-start">{isAr ? 'الدولة / الوكالة' : 'Nation / Agency'}</th>
                <th className="py-3 px-4 text-start">{isAr ? 'المنطقة' : 'Region'}</th>
                <th className="py-3 px-4 text-start">{isAr ? 'الوكالة' : 'Agency'}</th>
                <th className="py-3 px-4 text-start">{isAr ? 'أول إطلاق مداري' : 'First Orbital'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {tableRows
                .slice()
                .sort((a, b) => (a.firstOrbitalYear || 9999) - (b.firstOrbitalYear || 9999))
                .map((c) => (
                  <tr
                    key={c.id}
                    onClick={() => onNavigate({ view: 'countries', id: c.id })}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer"
                  >
                    <td className="py-3 px-4 font-semibold text-slate-900 dark:text-slate-100">{c.name[lang]}</td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-400">{c.region[lang]}</td>
                    <td className="py-3 px-4 font-mono">{c.activeSpaceAgency}</td>
                    <td className="py-3 px-4 font-mono tabular-nums">{c.firstOrbitalYear || (isAr ? 'تطوير / شبه مداري' : 'Developing')}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
