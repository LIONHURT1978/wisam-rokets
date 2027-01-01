import React, { useState } from 'react';
import type { Language } from '../types/encyclopedia';

export type DiagramKind =
  | 'anatomy'
  | 'propulsion'
  | 'trajectory'
  | 'newton'
  | 'gnc'
  | 'ecosystem'
  | 'evolution';

interface EducationalDiagramProps {
  kind: DiagramKind;
  lang: Language;
}

export const EducationalDiagram: React.FC<EducationalDiagramProps> = ({ kind, lang }) => {
  const [selectedPart, setSelectedPart] = useState<string>('fairing');
  const [propMode, setPropMode] = useState<'solid' | 'liquid' | 'hybrid' | 'electric'>('liquid');

  const isAr = lang === 'ar';

  if (kind === 'anatomy') {
    const parts = [
      {
        id: 'fairing',
        label: isAr ? 'غطاء الحمولة' : 'Payload Fairing',
        y: 35,
        h: 65,
        desc: isAr
          ? 'قشرة هوائية انسيابية تحمي القمر الصناعي أو المركبة الفضائية من الحرارة والضغط أثناء الصعود الأولي، وتُفصل بعد الخروج من الطبقات الكثيفة.'
          : 'Aerodynamic nose cone protecting delicate spacecraft from acoustic pressure and atmospheric heating before separating above dense air.',
      },
      {
        id: 'payload',
        label: isAr ? 'الحمولة العلمية' : 'Spacecraft Payload',
        y: 100,
        h: 50,
        desc: isAr
          ? 'القمر الصناعي أو الكبسولة المأهولة أو المرصد الفلكي الذي يشكل الهدف العلمي أو التجاري الأساسي للرحلة.'
          : 'Satellite, science observatory, or crew capsule representing the mission objective deployed at target orbit.',
      },
      {
        id: 'upper',
        label: isAr ? 'المرحلة العليا' : 'Upper Stage',
        y: 150,
        h: 85,
        desc: isAr
          ? 'تعمل في الفراغ الفضائي بدقة عالية لوضع الحمولة في مدارها النهائي أو دفعها نحو القمر والكواكب.'
          : 'Vacuum-optimized stage delivering final velocity adjustments for precise orbital insertion or interplanetary transfer.',
      },
      {
        id: 'avionics',
        label: isAr ? 'حجرة الملاحة والتحكم' : 'Avionics & GNC',
        y: 235,
        h: 35,
        desc: isAr
          ? 'تضم حواسيب الطيران والمستشعرات القصورية ووحدات الاتصالات والقياس عن بُعد لضمان استقرار المسار.'
          : 'Contains flight computers, inertial sensors, and telemetry radios coordinating safe vehicle guidance.',
      },
      {
        id: 'booster',
        label: isAr ? 'المرحلة الأولى (المعزز)' : 'First Stage Booster',
        y: 270,
        h: 115,
        desc: isAr
          ? 'توفر معظم طاقة الرفع اللازمة لمغادرة سطح الأرض ومقاومة الجاذبية والغلاف الجوي الكثيف.'
          : 'Primary lift section providing high thrust at launch to climb out of the lower atmosphere.',
      },
      {
        id: 'nozzle',
        label: isAr ? 'فوهات الدفع' : 'Exhaust Nozzles',
        y: 385,
        h: 40,
        desc: isAr
          ? 'تحوّل الطاقة الحرارية للغازات المتمددة إلى تيار طرد موجه يولّد قوة الدفع الصاعدة وفق قانون نيوتن الثالث.'
          : 'Conceptual expansion region converting thermal energy into directed momentum exchange producing thrust.',
      },
    ];
    const current = parts.find((p) => p.id === selectedPart) || parts[0];

    return (
      <div className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800 mb-6">
          <div>
            <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {isAr ? 'البنية التعليمية العامة لمركبة الإطلاق الفضائي' : 'Conceptual Anatomy of a Launch Vehicle'}
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {isAr ? 'انقر على أي جزء في المخطط لاستعراض وظيفته العامة (رسم تعليمي غير تنفيذي)' : 'Select any structural zone to inspect its general role (non-operational educational schematic)'}
            </p>
          </div>
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">FIG. A1</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5 flex justify-center">
            <svg viewBox="0 0 260 445" className="w-full max-w-[240px] h-auto" role="img" aria-label={isAr ? 'مخطط مكونات المركبة الفضائية' : 'Launch vehicle schematic'}>
              <line x1="130" y1="15" x2="130" y2="435" stroke="currentColor" strokeOpacity="0.15" strokeDasharray="4 4" className="text-slate-500" />
              {/* Fairing */}
              <path
                d="M130 22 C156 50 162 85 162 100 L98 100 C98 85 104 50 130 22 Z"
                onClick={() => setSelectedPart('fairing')}
                className={`cursor-pointer transition-colors ${selectedPart === 'fairing' ? 'fill-blue-600/25 stroke-blue-600 dark:stroke-sky-400' : 'fill-slate-100 dark:fill-slate-800 stroke-slate-400 dark:stroke-slate-600 hover:fill-blue-600/10'}`}
                strokeWidth="1.5"
              />
              {/* Payload */}
              <rect
                x="108" y="102" width="44" height="44" rx="2"
                onClick={() => setSelectedPart('payload')}
                className={`cursor-pointer transition-colors ${selectedPart === 'payload' ? 'fill-blue-600/25 stroke-blue-600 dark:stroke-sky-400' : 'fill-slate-200/80 dark:fill-slate-700 stroke-slate-400 dark:stroke-slate-600 hover:fill-blue-600/10'}`}
                strokeWidth="1.5"
              />
              {/* Upper Stage */}
              <rect
                x="98" y="148" width="64" height="84"
                onClick={() => setSelectedPart('upper')}
                className={`cursor-pointer transition-colors ${selectedPart === 'upper' ? 'fill-blue-600/25 stroke-blue-600 dark:stroke-sky-400' : 'fill-slate-100 dark:fill-slate-800 stroke-slate-400 dark:stroke-slate-600 hover:fill-blue-600/10'}`}
                strokeWidth="1.5"
              />
              {/* Avionics */}
              <rect
                x="96" y="234" width="68" height="32"
                onClick={() => setSelectedPart('avionics')}
                className={`cursor-pointer transition-colors ${selectedPart === 'avionics' ? 'fill-amber-500/25 stroke-amber-600 dark:stroke-amber-400' : 'fill-slate-200 dark:fill-slate-700 stroke-slate-400 dark:stroke-slate-600 hover:fill-amber-500/10'}`}
                strokeWidth="1.5"
              />
              {/* First Stage Booster */}
              <rect
                x="92" y="268" width="76" height="114"
                onClick={() => setSelectedPart('booster')}
                className={`cursor-pointer transition-colors ${selectedPart === 'booster' ? 'fill-blue-600/25 stroke-blue-600 dark:stroke-sky-400' : 'fill-slate-100 dark:fill-slate-800 stroke-slate-400 dark:stroke-slate-600 hover:fill-blue-600/10'}`}
                strokeWidth="1.5"
              />
              {/* Stabilizer Fins (conceptual) */}
              <path d="M92 340 L68 380 L92 380 Z" className="fill-slate-200 dark:fill-slate-800 stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.2" />
              <path d="M168 340 L192 380 L168 380 Z" className="fill-slate-200 dark:fill-slate-800 stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.2" />
              {/* Nozzles */}
              <path
                d="M104 382 L120 382 L124 418 L98 418 Z M140 382 L156 382 L162 418 L136 418 Z"
                onClick={() => setSelectedPart('nozzle')}
                className={`cursor-pointer transition-colors ${selectedPart === 'nozzle' ? 'fill-amber-500/30 stroke-amber-600 dark:stroke-amber-400' : 'fill-slate-300 dark:fill-slate-700 stroke-slate-500 hover:fill-amber-500/15'}`}
                strokeWidth="1.5"
              />
              {/* Callout pointers */}
              {parts.map((p) => {
                const active = selectedPart === p.id;
                const yMid = p.y + p.h / 2 - 4;
                return (
                  <g key={p.id} onClick={() => setSelectedPart(p.id)} className="cursor-pointer">
                    <line
                      x1="168"
                      y1={yMid}
                      x2="198"
                      y2={yMid}
                      className={active ? 'stroke-blue-600 dark:stroke-sky-400' : 'stroke-slate-300 dark:stroke-slate-700'}
                      strokeWidth={active ? '1.8' : '1'}
                    />
                    <text
                      x="204"
                      y={yMid + 4}
                      fontSize="10"
                      className={`font-mono ${active ? 'fill-blue-700 dark:fill-sky-400 font-semibold' : 'fill-slate-500 dark:fill-slate-400'}`}
                    >
                      {p.id.toUpperCase()}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="md:col-span-7 space-y-5">
            <div className="flex flex-wrap gap-1.5 border-b border-slate-200 dark:border-slate-800 pb-4">
              {parts.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedPart(p.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedPart === p.id
                      ? 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div>
              <p className="font-mono text-xs text-blue-700 dark:text-sky-400 uppercase tracking-wider mb-1">
                {current.id}
              </p>
              <h5 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-2">
                {current.label}
              </h5>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {current.desc}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'propulsion') {
    const modes = {
      solid: {
        title: isAr ? 'الدفع الصلب (مفاهيمي)' : 'Solid Propulsion (Conceptual)',
        control: isAr ? 'منخفضة (لا يمكن الإيقاف بعد التشغيل)' : 'Fixed burn profile (non-restartable)',
        complexity: isAr ? 'بساطة ميكانيكية عالية' : 'Low mechanical complexity',
        role: isAr ? 'المعززات الجانبية وبعض الصواريخ البحثية' : 'Side strap-on boosters & sounding rockets',
        efficiency: 62,
        simplicity: 92,
        flexibility: 30,
      },
      liquid: {
        title: isAr ? 'الدفع السائل (مفاهيمي)' : 'Liquid Propulsion (Conceptual)',
        control: isAr ? 'عالية (تنظيم الدفع وإعادة الإشعال)' : 'Throttleable and restartable in vacuum',
        complexity: isAr ? 'تعقيد مرتفع وخزانات مبردة' : 'Higher complexity (tanks & turbomachinery)',
        role: isAr ? 'المراحل الرئيسية والعليا للمهام المدارية' : 'Core orbital & upper deep-space stages',
        efficiency: 88,
        simplicity: 42,
        flexibility: 92,
      },
      hybrid: {
        title: isAr ? 'الدفع الهجين (مفاهيمي)' : 'Hybrid Propulsion (Conceptual)',
        control: isAr ? 'متوسطة (قابل للتحكم والإغلاق)' : 'Controllable via oxidizer flow valve',
        complexity: isAr ? 'متوسطة' : 'Moderate complexity',
        role: isAr ? 'الأبحاث الجامعية والرحلات شبه المدارية' : 'Sub-orbital research & academic flight beds',
        efficiency: 72,
        simplicity: 68,
        flexibility: 68,
      },
      electric: {
        title: isAr ? 'الدفع الكهربائي / الأيوني' : 'Electric / Ion Propulsion',
        control: isAr ? 'دقيقة جداً وطويلة الأمد' : 'Ultra-fine continuous thrust over years',
        complexity: isAr ? 'يتطلب ألواحاً شمسية أو طاقة كهربائية' : 'Requires high solar/electric power bus',
        role: isAr ? 'تصحيح مدارات الأقمار ومسارات الفضاء العميق' : 'Station-keeping & deep-space cruise',
        efficiency: 98,
        simplicity: 60,
        flexibility: 84,
      },
    };
    const active = modes[propMode];

    return (
      <div className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800 mb-6">
          <div>
            <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {isAr ? 'مقارنة نظرية بين مفاهيم أنظمة الدفع' : 'Theoretical Propulsion Concepts Comparison'}
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {isAr ? 'توضيح أكاديمي للفروق المفاهيمية فقط دون أي تفاصيل كيميائية أو تصنيعية' : 'Qualitative academic comparison with zero chemical formulations or fabrication data'}
            </p>
          </div>
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">FIG. P2</span>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-6">
          {(['solid', 'liquid', 'hybrid', 'electric'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setPropMode(k)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                propMode === k
                  ? 'bg-blue-700 text-white dark:bg-sky-500 dark:text-slate-950'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {modes[k].title.split('(')[0].trim()}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-3 text-sm">
            <h5 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{active.title}</h5>
            <dl className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-slate-200 dark:border-slate-800">
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-slate-500 dark:text-slate-400">{isAr ? 'قابلية التحكم' : 'Controllability'}</dt>
                <dd className="text-slate-900 dark:text-slate-100 text-end font-medium">{active.control}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-slate-500 dark:text-slate-400">{isAr ? 'التعقيد الهيكلي' : 'Structural Profile'}</dt>
                <dd className="text-slate-900 dark:text-slate-100 text-end font-medium">{active.complexity}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-slate-500 dark:text-slate-400">{isAr ? 'مجال الاستخدام الشائع' : 'Primary Mission Role'}</dt>
                <dd className="text-slate-900 dark:text-slate-100 text-end font-medium">{active.role}</dd>
              </div>
            </dl>
          </div>

          <div className="space-y-4">
            {[
              { label: isAr ? 'الكفاءة الطاقية النسبية (مؤشر مفهومي)' : 'Relative Theoretical Efficiency', value: active.efficiency },
              { label: isAr ? 'بساطة البنية الميكانيكية' : 'Mechanical Simplicity', value: active.simplicity },
              { label: isAr ? 'المرونة المدارية وإعادة التشغيل' : 'Mission Restart Flexibility', value: active.flexibility },
            ].map((bar) => (
              <div key={bar.label}>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-slate-600 dark:text-slate-300">{bar.label}</span>
                  <span className="font-mono text-slate-500 dark:text-slate-400 tabular-nums">{bar.value}%</span>
                </div>
                <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-sm overflow-hidden">
                  <div
                    className="h-full bg-blue-700 dark:bg-sky-400 transition-all duration-300"
                    style={{ width: `${bar.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'trajectory') {
    return (
      <div className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800 mb-5">
          <div>
            <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {isAr ? 'مقارنة المسارات الفيزيائية العامة للصواريخ' : 'Comparative Flight Regime Profiles'}
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {isAr ? 'تمثيل نوعي للفرق بين المدار الأرضي، المسار البحثي، المسار الباليستي، والطيران الجوي' : 'Qualitative contrast between orbital ascent, sounding rockets, sub-orbital arcs, and winged atmospheric flight'}
            </p>
          </div>
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">FIG. T3</span>
        </div>

        <svg viewBox="0 0 720 260" className="w-full h-auto" role="img" aria-label="Flight trajectory profiles">
          {/* Atmosphere zones */}
          <rect x="0" y="0" width="720" height="75" className="fill-slate-900/5 dark:fill-slate-100/5" />
          <line x1="0" y1="75" x2="720" y2="75" stroke="currentColor" strokeDasharray="5 5" className="text-slate-400 dark:text-slate-600" strokeOpacity="0.6" />
          <text x="16" y="66" fontSize="11" className="fill-slate-500 dark:fill-slate-400 font-mono">
            {isAr ? 'خط كارمان (~100 كم — بداية الفضاء)' : 'Kármán Line (~100 km — Space Boundary)'}
          </text>

          {/* Earth curved horizon */}
          <path d="M0 230 Q360 205 720 230 L720 260 L0 260 Z" className="fill-slate-200 dark:fill-slate-800" />
          <path d="M0 230 Q360 205 720 230" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-slate-400 dark:text-slate-600" />

          {/* Orbital trajectory */}
          <path d="M70 225 C100 120 190 42 400 38 L700 38" fill="none" stroke="#2563EB" strokeWidth="2.5" />
          <text x="495" y="28" fontSize="11" className="fill-blue-700 dark:fill-sky-400 font-medium">
            {isAr ? 'صاروخ مداري / فضائي' : 'Orbital Launch Vehicle'}
          </text>

          {/* Sounding rocket vertical arc */}
          <path d="M120 222 Q165 20 220 220" fill="none" stroke="#0891B2" strokeWidth="2" strokeDasharray="6 3" />
          <text x="145" y="102" fontSize="10" className="fill-cyan-700 dark:fill-cyan-400">
            {isAr ? 'بحثي (شبه مداري)' : 'Sounding'}
          </text>

          {/* Sub-orbital ballistic concept */}
          <path d="M160 220 Q360 40 540 218" fill="none" stroke="#D97706" strokeWidth="2" />
          <text x="320" y="138" fontSize="10" className="fill-amber-700 dark:fill-amber-400">
            {isAr ? 'مسار باليستي (تحت تأثير الجاذبية)' : 'Sub-Orbital Ballistic Arc'}
          </text>

          {/* Atmospheric cruise */}
          <path d="M210 218 L245 182 L490 182" fill="none" stroke="#64748B" strokeWidth="2" strokeDasharray="3 3" />
          <text x="320" y="174" fontSize="10" className="fill-slate-600 dark:fill-slate-300">
            {isAr ? 'طيران جوي مستمر (مجنح)' : 'Atmospheric Winged Flight'}
          </text>
        </svg>
      </div>
    );
  }

  if (kind === 'newton') {
    return (
      <div className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800 mb-5">
          <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            {isAr ? 'مبدأ الفعل ورد الفعل في الفراغ (قانون نيوتن الثالث)' : 'Action & Reaction Principle (Newton’s Third Law)'}
          </h4>
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">FIG. N4</span>
        </div>
        <svg viewBox="0 0 640 160" className="w-full h-auto" role="img" aria-label="Newton third law schematic">
          {/* Exhaust arrow left */}
          <line x1="250" y1="80" x2="80" y2="80" stroke="#D97706" strokeWidth="3" />
          <polygon points="80,80 96,72 96,88" fill="#D97706" />
          <text x="85" y="60" fontSize="12" className="fill-amber-700 dark:fill-amber-400 font-medium">
            {isAr ? 'طرد الغازات (الفعل)' : 'Exhaust Momentum (Action)'}
          </text>
          {/* Vehicle body */}
          <rect x="260" y="56" width="120" height="48" rx="4" className="fill-slate-200 dark:fill-slate-800 stroke-slate-500" strokeWidth="1.5" />
          <path d="M380 56 L418 80 L380 104 Z" className="fill-slate-300 dark:fill-slate-700 stroke-slate-500" strokeWidth="1.5" />
          <path d="M260 66 L246 58 L246 102 L260 94 Z" className="fill-slate-400 dark:fill-slate-600" />
          <text x="292" y="84" fontSize="12" className="fill-slate-900 dark:fill-slate-100 font-mono">m(t)</text>
          {/* Thrust arrow right */}
          <line x1="428" y1="80" x2="580" y2="80" stroke="#2563EB" strokeWidth="3" />
          <polygon points="580,80 564,72 564,88" fill="#2563EB" />
          <text x="440" y="60" fontSize="12" className="fill-blue-700 dark:fill-sky-400 font-medium">
            {isAr ? 'قوة الدفع للأمام (رد الفعل)' : 'Forward Thrust (Reaction)'}
          </text>
          <text x="200" y="138" fontSize="11" className="fill-slate-500 dark:fill-slate-400 font-mono">
            {isAr ? 'لا يحتاج الصاروخ إلى هواء خارجي ليعمل — يتبادل الزخم مع غازاته فقط' : 'No atmosphere needed — momentum is exchanged directly between vehicle and exhaust'}
          </text>
        </svg>
      </div>
    );
  }

  if (kind === 'gnc') {
    const blocks = [
      { id: 'sensors', title: isAr ? 'المستشعرات' : 'Sensors (IMU / Star)', x: 20 },
      { id: 'nav', title: isAr ? 'الملاحة (Navigation)' : 'Navigation State', x: 185 },
      { id: 'guid', title: isAr ? 'التوجيه (Guidance)' : 'Guidance Target', x: 350 },
      { id: 'ctrl', title: isAr ? 'التحكم (Control)' : 'Control Actuators', x: 515 },
    ];
    return (
      <div className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800 mb-5">
          <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            {isAr ? 'حلقة التوجيه والملاحة والتحكم المغلقة (GNC)' : 'Closed-Loop Guidance, Navigation & Control (GNC)'}
          </h4>
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">FIG. G5</span>
        </div>
        <svg viewBox="0 0 680 155" className="w-full h-auto" role="img" aria-label="GNC feedback loop">
          {blocks.map((b, i) => (
            <g key={b.id}>
              <rect x={b.x} y="30" width="142" height="58" rx="4" className="fill-slate-100 dark:fill-slate-800 stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
              <text x={b.x + 71} y="63" textAnchor="middle" fontSize="11" className="fill-slate-900 dark:fill-slate-100 font-medium">
                {b.title}
              </text>
              {i < blocks.length - 1 && (
                <g>
                  <line x1={b.x + 142} y1="59" x2={blocks[i + 1].x - 4} y2="59" stroke="#2563EB" strokeWidth="2" />
                  <polygon points={`${blocks[i + 1].x - 2},59 ${blocks[i + 1].x - 10},54 ${blocks[i + 1].x - 10},64`} fill="#2563EB" />
                </g>
              )}
            </g>
          ))}
          {/* Feedback loop */}
          <path d="M586 88 L586 125 L91 125 L91 92" fill="none" stroke="#64748B" strokeWidth="1.5" strokeDasharray="5 4" />
          <polygon points="91,89 86,97 96,97" fill="#64748B" />
          <text x="340" y="143" textAnchor="middle" fontSize="11" className="fill-slate-500 dark:fill-slate-400">
            {isAr ? 'تغذية راجعة مستمرة لقياس الموقع والسرعة الفعلية ومطابقتها مع الخطة المدارية' : 'Continuous state feedback loop aligning actual motion with planned trajectory'}
          </text>
        </svg>
      </div>
    );
  }

  // ecosystem or evolution fallback
  return (
    <div className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800 mb-5">
        <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          {kind === 'evolution'
            ? isAr ? 'مسار التطور التاريخي لتكنولوجيا الصواريخ' : 'Historical Evolution of Rocket Technology'
            : isAr ? 'العلاقة التكاملية بين الدول والوكالات والشركات والمؤسسات البحثية' : 'Global Aerospace Ecosystem Relationships'}
        </h4>
        <span className="font-mono text-xs text-slate-500 dark:text-slate-400">{kind === 'evolution' ? 'FIG. H6' : 'FIG. E7'}</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {(kind === 'evolution'
          ? [
              { code: '01', yr: '1232 – 1850', t: isAr ? 'الدفع بالبارود والهياكل المبكرة' : 'Early Powder Rockets', d: isAr ? 'الصين والهند وأوروبا (كونغريف)' : 'China, Mysore & Congreve' },
              { code: '02', yr: '1903 – 1944', t: isAr ? 'التنظير والوقود السائل' : 'Theory & Liquid Flight', d: isAr ? 'تسيولكوفسكي، غودارد، وأوبيرث' : 'Tsiolkovsky, Goddard & Oberth' },
              { code: '03', yr: '1957 – 2010', t: isAr ? 'سباق الفضاء والمحطات المدارية' : 'Orbital & Lunar Age', d: isAr ? 'سبوتنيك، أبولو، المكوك، ISS' : 'Sputnik, Apollo, Shuttle & ISS' },
              { code: '04', yr: '2015 – 2027+', t: isAr ? 'إعادة الاستخدام والفضاء العميق' : 'Reusability & Deep Space', d: isAr ? 'Falcon 9، Artemis، JWST، القمر' : 'Reusable boosters, Artemis & JWST' },
            ]
          : [
              { code: '01', yr: isAr ? 'الوكالات الحكومية' : 'Space Agencies', t: 'NASA · ESA · JAXA · ISRO · CNSA', d: isAr ? 'التمويل العلمي، السياسات، والمهمات الكوكبية' : 'Public science, standards & planetary exploration' },
              { code: '02', yr: isAr ? 'المعاهد والجامعات' : 'Research Labs', t: 'JPL · DLR · CNES · MIT · ONERA', d: isAr ? 'الفيزياء الأساسية، أنفاق الرياح، والاختبارات' : 'Aerodynamics, materials & flight qualification' },
              { code: '03', yr: isAr ? 'الشركات المصنعة' : 'Manufacturers', t: 'SpaceX · ArianeGroup · MHI · ULA', d: isAr ? 'التصنيع المتكامل، الإطلاق التجاري، وإعادة الاستخدام' : 'Launcher manufacturing & commercial operations' },
              { code: '04', yr: isAr ? 'الأطر الدولية' : 'Global Governance', t: 'UNOOSA · AIAA · IEEE', d: isAr ? 'المعاهدات السلمية وسجل الأجسام المدارية' : 'Peaceful treaties, debris rules & open research' },
            ]
        ).map((node) => (
          <div key={node.code} className="p-4 border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50">
            <span className="font-mono text-xs text-blue-700 dark:text-sky-400">{node.code}</span>
            <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1">{node.yr}</p>
            <h5 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-2">{node.t}</h5>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">{node.d}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
