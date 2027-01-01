import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { VerifiedImage } from './VerifiedImage';
import { domainLabel } from '../lib/i18n';
import type { CountryProfile, Language } from '../types/encyclopedia';

interface WorldMapProps {
  countries: CountryProfile[];
  selectedId: string;
  onSelect: (id: string) => void;
  onOpenCountry: (id: string) => void;
  lang: Language;
}

export const WorldMap: React.FC<WorldMapProps> = ({
  countries,
  selectedId,
  onSelect,
  onOpenCountry,
  lang,
}) => {
  const isAr = lang === 'ar';
  const selected = countries.find((c) => c.id === selectedId) || countries[0];

  return (
    <div className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-8 p-4 md:p-6 bg-slate-50 dark:bg-[#090F1A] border-b lg:border-b-0 lg:border-e border-slate-200 dark:border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {isAr ? 'التوزيع الجغرافي للدول وبرامج الفضاء والصواريخ' : 'Global Distribution of Rocket & Space Nations'}
            </h4>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
              {countries.length} {isAr ? 'دولة / وكالة' : 'Programs'}
            </span>
          </div>

          <div className="w-full overflow-hidden rounded border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#070B12]">
            <svg
              viewBox="0 0 1000 470"
              className="w-full h-auto block"
              role="img"
              aria-label={isAr ? 'خريطة العالم التفاعلية لدول الفضاء' : 'Interactive world map of space nations'}
            >
              {/* Subtle latitude/longitude grid lines */}
              {[90, 180, 270, 360].map((y) => (
                <line key={y} x1="0" y1={y} x2="1000" y2={y} stroke="currentColor" strokeOpacity="0.08" className="text-slate-500" />
              ))}
              {[200, 400, 600, 800].map((x) => (
                <line key={x} x1={x} y1="0" x2={x} y2="470" stroke="currentColor" strokeOpacity="0.08" className="text-slate-500" />
              ))}
              <line x1="0" y1="265" x2="1000" y2="265" stroke="currentColor" strokeOpacity="0.18" strokeDasharray="4 4" className="text-blue-500" />
              <text x="12" y="259" fontSize="9" className="fill-slate-400 font-mono">EQUATOR</text>

              {/* Simplified clean continental silhouettes */}
              <g className="fill-slate-200/85 dark:fill-slate-800/90 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1">
                {/* North America */}
                <path d="M90,95 L235,70 L300,115 L280,165 L235,205 L200,238 L165,220 L135,180 L95,145 Z" />
                {/* Greenland */}
                <path d="M315,35 L385,28 L395,75 L340,88 Z" />
                {/* South America */}
                <path d="M235,255 L315,265 L355,315 L330,390 L285,442 L255,410 L240,340 L225,285 Z" />
                {/* Europe */}
                <path d="M455,82 L548,68 L572,115 L560,152 L510,162 L465,155 L452,122 Z" />
                {/* Africa */}
                <path d="M455,175 L548,175 L588,230 L578,315 L535,388 L495,388 L470,315 L440,250 Z" />
                {/* Asia */}
                <path d="M565,70 L840,70 L895,135 L850,198 L785,235 L725,255 L665,248 L605,228 L565,188 Z" />
                {/* Japan */}
                <path d="M825,152 L846,162 L838,195 L822,188 Z" />
                {/* Indonesia / Maritime SE Asia */}
                <path d="M740,268 L815,274 L828,292 L755,290 Z" />
                {/* Australia */}
                <path d="M765,335 L865,332 L890,382 L848,418 L772,408 L752,368 Z" />
              </g>

              {/* Country markers */}
              {countries.map((c) => {
                const active = c.id === selected.id;
                return (
                  <g
                    key={c.id}
                    onClick={() => onSelect(c.id)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={c.name[lang]}
                  >
                    {active && (
                      <circle cx={c.coordinates.x} cy={c.coordinates.y} r="15" className="fill-blue-600/20 dark:fill-sky-400/25 stroke-blue-600 dark:stroke-sky-400" strokeWidth="1.2" />
                    )}
                    <circle
                      cx={c.coordinates.x}
                      cy={c.coordinates.y}
                      r={active ? 7 : 5}
                      className={active ? 'fill-blue-700 dark:fill-sky-400 stroke-white dark:stroke-slate-950' : 'fill-slate-700 dark:fill-slate-300 stroke-white dark:stroke-slate-900 hover:fill-blue-600'}
                      strokeWidth="1.5"
                    />
                    {active && (
                      <text
                        x={c.coordinates.x}
                        y={c.coordinates.y - 19}
                        textAnchor="middle"
                        fontSize="11"
                        className="fill-slate-900 dark:fill-slate-100 font-semibold"
                      >
                        {c.code}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        <div className="lg:col-span-4 p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="aspect-[16/10] w-full rounded overflow-hidden mb-4">
              <VerifiedImage
                imageKey={selected.imageKey}
                alt={selected.name[lang]}
                lang={lang}
                className="w-full h-full"
              />
            </div>
            <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-1">
              {selected.code} · {selected.activeSpaceAgency}
              {selected.firstOrbitalYear ? ` · ${selected.firstOrbitalYear}` : ''}
            </p>
            <h5 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-2">
              {selected.name[lang]}
            </h5>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
              {selected.overview[lang]}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {selected.domainFocus.map((d) => domainLabel(d, lang)).join(' · ')}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenCountry(selected.id)}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-slate-900 hover:bg-blue-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 rounded-md transition-colors cursor-pointer"
          >
            <span>{isAr ? 'استعراض الملف الكامل للدولة' : 'Open Full Nation Profile'}</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
