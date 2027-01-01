import React, { useState } from 'react';
import { ArrowUpRight, Search, Globe, Sun, Moon } from 'lucide-react';
import { VerifiedImage, type LightboxPayload } from '../components/VerifiedImage';
import { EducationalDiagram } from '../components/EducationalDiagrams';
import { domainLabel, knowledgeLevelLabel } from '../lib/i18n';
import type { ActiveRoute, EncyclopediaStore, Language, Theme } from '../types/encyclopedia';

interface HomeViewProps {
  store: EncyclopediaStore;
  lang: Language;
  theme: Theme;
  onToggleLang: () => void;
  onToggleTheme: () => void;
  onNavigate: (r: ActiveRoute) => void;
  onGlobalSearch: (q: string) => void;
  onZoom: (payload: LightboxPayload) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  store,
  lang,
  theme,
  onToggleLang,
  onToggleTheme,
  onNavigate,
  onGlobalSearch,
  onZoom,
}) => {
  const isAr = lang === 'ar';
  const [heroSearch, setHeroSearch] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (heroSearch.trim()) onGlobalSearch(heroSearch.trim());
  };

  const featuredSpaceTypes = store.rocketTypes.filter((rt) => rt.domain !== 'defense').slice(0, 6);
  const historicalDefenseTypes = store.rocketTypes.filter((rt) => rt.domain === 'defense').slice(0, 6);

  return (
    <div className="space-y-16 md:space-y-24 pb-20">
      {/* Institutional Hero Split */}
      <section className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#090F1A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between gap-8">
              <div className="space-y-5">
                <p className="text-xs font-mono text-blue-700 dark:text-sky-400 tracking-wider">
                  WISAM MISSILE &amp; ROCKET TECHNOLOGY · {isAr ? 'موسوعة علمية مرجعية عالمية' : 'GLOBAL REFERENCE ENCYCLOPEDIA'}
                </p>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-semibold leading-tight text-slate-900 dark:text-slate-100">
                  {isAr
                    ? 'الموسوعة العالمية الشاملة لتاريخ وعلوم وتقنيات الصواريخ والفضاء'
                    : 'The Global Scientific Encyclopedia of Rocket & Space Technology'}
                </h1>
                <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300 max-w-xl">
                  {isAr
                    ? 'مرجع أكاديمي وتقني ثنائي اللغة يوثق تاريخ الصواريخ، وتصنيفاتها المدنية والفضائية والتاريخية، والدول والشركات المصنعة، والعلماء الرواد، والمبادئ الهندسية العامة استناداً إلى مصادر NASA وESA وUNOOSA وصور فوتوغرافية حقيقية موثقة.'
                    : 'An authoritative bilingual research archive documenting rocket history, orbital and historical classifications, launch nations, aerospace manufacturers, pioneering scientists, and propulsion physics backed by NASA, ESA, UNOOSA, and verified photography.'}
                </p>

                <form onSubmit={handleSubmit} className="relative max-w-xl pt-2">
                  <Search className="w-4 h-4 text-slate-400 absolute top-[calc(50%+4px)] -translate-y-1/2 start-3.5 pointer-events-none" />
                  <input
                    type="text"
                    value={heroSearch}
                    onChange={(e) => setHeroSearch(e.target.value)}
                    placeholder={isAr ? 'ابحث في الموسوعة: صواريخ، دول، شركات، علماء...' : 'Search vehicles, nations, agencies, scientists...'}
                    className="w-full ps-10 pe-24 py-3 text-sm bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/40"
                  />
                  <button
                    type="submit"
                    className="absolute end-1.5 top-[calc(50%+4px)] -translate-y-1/2 px-4 py-1.5 text-xs font-medium text-white bg-slate-900 hover:bg-blue-700 dark:bg-sky-500 dark:text-slate-950 rounded transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {isAr ? 'بحث' : 'Search'}
                  </button>
                </form>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'types' })}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{isAr ? 'استكشف أنواع الصواريخ' : 'Explore Rocket Types'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'explore' })}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{isAr ? 'الخريطة والمقارنات' : 'Map & Compare'}</span>
                </button>
                <div className="flex items-center gap-2 ms-auto">
                  <button
                    type="button"
                    onClick={onToggleLang}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md cursor-pointer whitespace-nowrap"
                    aria-label="Toggle language"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>{isAr ? 'EN' : 'عربي'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={onToggleTheme}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md cursor-pointer whitespace-nowrap"
                    aria-label="Toggle color theme"
                  >
                    {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col">
              <div className="flex-1 min-h-[300px] lg:min-h-[420px] rounded-md overflow-hidden border border-slate-200 dark:border-slate-800">
                <VerifiedImage
                  imageKey="hero_launch"
                  alt={isAr ? 'إطلاق نظام الإطلاق الفضائي SLS في برنامج أرتميس' : 'Space Launch System Artemis liftoff photograph'}
                  lang={lang}
                  onZoom={onZoom}
                  priority
                  showCaption
                  className="h-full flex flex-col"
                  imgClassName="w-full h-full object-cover min-h-[290px] lg:min-h-[400px]"
                />
              </div>
            </div>
          </div>

          {/* Full-width archival index metrics strip below the hero split */}
          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-10 pt-8 border-t border-slate-200 dark:border-slate-800">
            {[
              { value: store.rocketTypes.length, label: isAr ? 'تصنيف رئيسي للصواريخ' : 'Rocket & Missile Categories', view: 'types' as const },
              { value: store.countries.length, label: isAr ? 'دولة وبرنامج فضائي' : 'Nations & Space Programs', view: 'countries' as const },
              { value: store.companies.length, label: isAr ? 'شركة ووكالة عالمية' : 'Global Manufacturers & Agencies', view: 'companies' as const },
              { value: store.media.length, label: isAr ? 'صورة حقيقية موثقة' : 'Verified Archival Photographs', view: 'media' as const },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => onNavigate({ view: item.view })}
                className="text-start group cursor-pointer"
              >
                <dd className="text-3xl font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums group-hover:text-blue-700 dark:group-hover:text-sky-400 transition-colors">
                  {item.value}
                </dd>
                <dt className="text-xs text-slate-500 dark:text-slate-400 mt-1">{item.label}</dt>
              </button>
            ))}
          </dl>
        </div>
      </section>

      {/* Brief editorial distinction notice (civil/space vs historical/defense) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-b border-slate-200 dark:border-slate-800 pb-14">
          <div className="lg:col-span-4">
            <h2 className="text-2xl font-serif font-semibold text-slate-900 dark:text-slate-100">
              {isAr ? 'مقدمة في تاريخ ومنهجية تكنولوجيا الصواريخ' : 'Introduction & Editorial Methodology'}
            </h2>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            <p>
              {isAr
                ? 'امتد تطور الصواريخ من السهام النارية القديمة في الصين خلال القرن الثالث عشر إلى مركبات الإطلاق المداري القابلة لإعادة الاستخدام في القرن الحادي والعشرين. وتجمع هذه الموسوعة بين التوثيق التاريخي والمبادئ الفيزيائية والهندسية العامة بأسلوب أكاديمي منظم.'
                : 'Rocketry spans eight centuries—from 13th-century Chinese fire arrows to reusable orbital boosters and deep-space observatories. This encyclopedia unites historical scholarship, foundational physics, and verified photography into one structured global reference.'}
            </p>
            <p>
              {isAr
                ? 'تفصل المنصة بوضوح بين برامج الفضاء المدنية والعلمية وبين السياق التاريخي لأنظمة الدفاع والصواريخ العسكرية، وتلتزم التزاماً صارماً بتقديم محتوى تعليمي عام دون نشر أي تعليمات تصنيعية أو وصفات وقود أو حسابات تصميم تنفيذية للأسلحة.'
                : 'Content clearly separates peaceful space exploration from historical and defensive missile contexts. All entries remain strictly educational, high-level, and non-operational—excluding fabrication instructions, propellant recipes, or actionable weapon design calculations.'}
            </p>
          </div>
        </div>
      </section>

      {/* Classifications split: Civil/Space vs Historical/Defense */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-serif font-semibold text-slate-900 dark:text-slate-100">
              {isAr ? 'موسوعة تصنيفات الصواريخ' : 'Rocket & Missile Classifications'}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              {isAr ? '12 قسماً علمياً مستقلاً مع فصل واضح بين الاستخدام الفضائي المدني والسياق التاريخي الدفاعي' : '12 dedicated articles clearly distinguishing civil spaceflight from historical defense contexts'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ view: 'types' })}
            className="text-sm font-medium text-blue-700 dark:text-sky-400 hover:underline inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
          >
            <span>{isAr ? 'عرض جميع التصنيفات (12)' : 'View All 12 Categories'}</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Civil & Space */}
        <div className="space-y-4">
          <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
            01 · {isAr ? 'البرامج الفضائية والمدنية والبحثية' : 'Space, Civil & Scientific Programs'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredSpaceTypes.map((rt) => (
              <article
                key={rt.id}
                onClick={() => onNavigate({ view: 'types', id: rt.id })}
                className="group cursor-pointer flex flex-col border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 hover:border-blue-600/60 dark:hover:border-sky-400/60 transition-colors"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <VerifiedImage imageKey={rt.imageKey} alt={rt.title[lang]} lang={lang} className="w-full h-full" />
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-1.5">
                    {domainLabel(rt.domain, lang)} · {knowledgeLevelLabel(rt.knowledgeLevel, lang)}
                  </p>
                  <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-sky-400 transition-colors">
                    {rt.title[lang]}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                    {rt.subtitle[lang]}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Historical & Defense */}
        <div className="space-y-4">
          <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
            02 · {isAr ? 'الفئات التاريخية والدفاعية (عرض أكاديمي عام غير تنفيذي)' : 'Historical & Defensive Categories (Educational Overview)'}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {historicalDefenseTypes.map((rt) => (
              <article
                key={rt.id}
                onClick={() => onNavigate({ view: 'types', id: rt.id })}
                className="group cursor-pointer flex gap-4 p-3.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 hover:border-blue-600/60 dark:hover:border-sky-400/60 transition-colors items-center"
              >
                <div className="w-24 h-20 shrink-0 overflow-hidden rounded-sm">
                  <VerifiedImage imageKey={rt.imageKey} alt={rt.title[lang]} lang={lang} className="w-full h-full" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    {String(rt.order).padStart(2, '0')} · {rt.generalSpecs.typicalEra}
                  </p>
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-sky-400 transition-colors truncate mt-0.5">
                    {rt.title[lang]}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mt-1">
                    {rt.subtitle[lang]}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Leading Nations Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-serif font-semibold text-slate-900 dark:text-slate-100">
              {isAr ? 'الدول الرائدة في علوم الصواريخ والفضاء' : 'Leading Rocket & Space Nations'}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              {isAr ? 'ملفات شاملة لـ16 دولة ووكالة فضاء عالمية مع روابطها الرسمية' : 'Profiles for 16 spacefaring and missile-research nations with official agency portals'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ view: 'countries' })}
            className="text-sm font-medium text-blue-700 dark:text-sky-400 hover:underline inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
          >
            <span>{isAr ? 'استعراض جميع الدول' : 'Browse All Nations'}</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {store.countries.slice(0, 8).map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => onNavigate({ view: 'countries', id: c.id })}
              className="text-start group border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 hover:border-blue-600/60 dark:hover:border-sky-400/60 transition-colors cursor-pointer overflow-hidden"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <VerifiedImage imageKey={c.imageKey} alt={c.name[lang]} lang={lang} className="w-full h-full" />
              </div>
              <div className="p-4">
                <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  {c.code} · {c.activeSpaceAgency}{c.firstOrbitalYear ? ` · ${c.firstOrbitalYear}` : ''}
                </p>
                <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100 mt-1 group-hover:text-blue-700 dark:group-hover:text-sky-400 transition-colors">
                  {c.name[lang]}
                </h4>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Manufacturers & Pioneers Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
            <h2 className="text-2xl md:text-3xl font-serif font-semibold text-slate-900 dark:text-slate-100">
              {isAr ? 'أبرز الشركات والمؤسسات المصنعة' : 'Global Manufacturers & Space Agencies'}
            </h2>
            <button
              type="button"
              onClick={() => onNavigate({ view: 'companies' })}
              className="text-sm font-medium text-blue-700 dark:text-sky-400 hover:underline inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
            >
              <span>{isAr ? 'الدليل الكامل (13)' : 'Full Directory (13)'}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {store.companies.slice(0, 4).map((co) => (
              <button
                key={co.id}
                type="button"
                onClick={() => onNavigate({ view: 'companies', id: co.id })}
                className="text-start group border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 hover:border-blue-600/60 dark:hover:border-sky-400/60 transition-colors cursor-pointer"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <VerifiedImage imageKey={co.imageKey} alt={co.name} lang={lang} className="w-full h-full" />
                </div>
                <div className="p-4">
                  <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    {co.founded} · {co.countryName[lang]}
                  </p>
                  <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100 mt-1 group-hover:text-blue-700 dark:group-hover:text-sky-400 transition-colors">
                    {co.name}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 truncate">
                    {co.majorPrograms[lang].slice(0, 2).join(' · ')}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Scientists Portraits */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
            <h2 className="text-2xl md:text-3xl font-serif font-semibold text-slate-900 dark:text-slate-100">
              {isAr ? 'رواد وعلماء ومهندسو الصواريخ والفضاء' : 'Pioneering Rocket Scientists & Engineers'}
            </h2>
            <button
              type="button"
              onClick={() => onNavigate({ view: 'scientists' })}
              className="text-sm font-medium text-blue-700 dark:text-sky-400 hover:underline inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
            >
              <span>{isAr ? 'موسوعة العلماء (10)' : 'All Pioneers (10)'}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
            {store.scientists.slice(0, 5).map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => onNavigate({ view: 'scientists', id: s.id })}
                className="text-start group cursor-pointer border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 hover:border-blue-600/60 dark:hover:border-sky-400/60 transition-colors"
              >
                <div className="aspect-[3/4] overflow-hidden bg-slate-200 dark:bg-slate-800">
                  <VerifiedImage imageKey={s.imageKey} alt={s.name[lang]} lang={lang} className="w-full h-full" imgClassName="w-full h-full object-cover object-top" />
                </div>
                <div className="p-3.5">
                  <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                    {s.birthYear}–{s.deathYear || ''}
                  </p>
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-0.5 group-hover:text-blue-700 dark:group-hover:text-sky-400 transition-colors">
                    {s.name[lang]}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                    {s.nationality[lang]}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Diagram Preview + Latest Research Reports */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <EducationalDiagram kind="anatomy" lang={lang} />

        <div className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
            <h2 className="text-2xl md:text-3xl font-serif font-semibold text-slate-900 dark:text-slate-100">
              {isAr ? 'أحدث الأبحاث والتقارير العلمية المنشورة' : 'Latest Published Research & Institutional Reports'}
            </h2>
            <button
              type="button"
              onClick={() => onNavigate({ view: 'references' })}
              className="text-sm font-medium text-blue-700 dark:text-sky-400 hover:underline inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
            >
              <span>{isAr ? 'مركز المصادر العالمية' : 'Global References'}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {store.researchReports.slice(0, 3).map((rep) => (
              <a
                key={rep.id}
                href={rep.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 hover:border-blue-600/60 dark:hover:border-sky-400/60 transition-colors flex flex-col"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <VerifiedImage imageKey={rep.imageKey} alt={rep.title[lang]} lang={lang} className="w-full h-full" />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-1.5">
                      {rep.organization} · {rep.year} · {rep.category[lang]}
                    </p>
                    <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-sky-400 transition-colors leading-snug">
                      {rep.title[lang]}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                      {rep.summary[lang]}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 dark:text-sky-400">
                    <span>{isAr ? 'الاطلاع على المصدر الرسمي' : 'Read Official Report'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
