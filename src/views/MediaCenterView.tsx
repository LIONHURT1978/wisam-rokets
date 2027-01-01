import React, { useState } from 'react';
import { ExternalLink, Search, ShieldCheck, RefreshCw, Plus } from 'lucide-react';
import { VerifiedImage, type LightboxPayload } from '../components/VerifiedImage';
import type { EncyclopediaStore, Language, MediaAsset } from '../types/encyclopedia';

interface MediaCenterViewProps {
  store: EncyclopediaStore;
  lang: Language;
  onZoom: (payload: LightboxPayload) => void;
  onAddMedia: (asset: MediaAsset) => void;
}

interface LiveSearchItem {
  id: string;
  title: string;
  url: string;
  source: string;
  sourceUrl: string;
  license: string;
  credit: string;
}

interface HealthCheckResult {
  url: string;
  ok: boolean;
  status: number;
  contentType: string;
  latencyMs: number;
  error?: string;
}

export const MediaCenterView: React.FC<MediaCenterViewProps> = ({ store, lang, onZoom, onAddMedia }) => {
  const isAr = lang === 'ar';
  const [cat, setCat] = useState<'all' | MediaAsset['category']>('all');
  const [liveQuery, setLiveQuery] = useState('');
  const [liveResults, setLiveResults] = useState<LiveSearchItem[]>([]);
  const [searching, setSearching] = useState(false);
  const [searchSource, setSearchSource] = useState<'all' | 'nasa' | 'wiki'>('all');
  const [checking, setChecking] = useState(false);
  const [healthMap, setHealthMap] = useState<Record<string, HealthCheckResult>>({});
  const [checkSummary, setCheckSummary] = useState<string>('');

  const categories: Array<{ id: 'all' | MediaAsset['category']; label: string }> = [
    { id: 'all', label: isAr ? `الكل (${store.media.length})` : `All (${store.media.length})` },
    { id: 'launch', label: isAr ? 'مراحل الإطلاق' : 'Launches' },
    { id: 'engine', label: isAr ? 'المحركات والهندسة' : 'Engines & Engineering' },
    { id: 'scientist', label: isAr ? 'العلماء والرواد' : 'Scientists' },
    { id: 'historical', label: isAr ? 'صور تاريخية' : 'Historical' },
    { id: 'research', label: isAr ? 'أبحاث وفضاء عميق' : 'Research & Deep Space' },
    { id: 'facility', label: isAr ? 'مرافق ومراكز تحكم' : 'Facilities' },
    { id: 'defense', label: isAr ? 'أنظمة دفاعية موثقة' : 'Defense Systems' },
  ];

  const filtered = store.media.filter((m) => cat === 'all' || m.category === cat);

  const handleLiveSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!liveQuery.trim()) return;
    setSearching(true);
    try {
      const res = await fetch(
        `/api/images/search?q=${encodeURIComponent(liveQuery.trim())}&source=${searchSource}`
      );
      const data = await res.json();
      setLiveResults(data.results || []);
    } catch {
      setLiveResults([]);
    } finally {
      setSearching(false);
    }
  };

  const handleVerifyBatch = async () => {
    setChecking(true);
    setCheckSummary('');
    try {
      const sample = filtered.slice(0, 40).map((m) => m.url);
      const res = await fetch('/api/images/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ urls: sample }),
      });
      const data = await res.json();
      const next: Record<string, HealthCheckResult> = { ...healthMap };
      let okCount = 0;
      for (const r of (data.results || []) as HealthCheckResult[]) {
        next[r.url] = r;
        if (r.ok) okCount++;
      }
      setHealthMap(next);
      setCheckSummary(
        isAr
          ? `تم فحص ${sample.length} رابطاً: ${okCount} يعمل بشكل سليم، ${sample.length - okCount} يحتاج مراجعة.`
          : `Checked ${sample.length} URLs: ${okCount} healthy, ${sample.length - okCount} flagged.`
      );
    } catch {
      setCheckSummary(isAr ? 'تعذر الاتصال بخادم فحص الروابط.' : 'Unable to reach link validator.');
    } finally {
      setChecking(false);
    }
  };

  const addLiveAsset = (item: LiveSearchItem) => {
    onAddMedia({
      id: `media-live-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      key: `live_${Date.now()}`,
      title: { ar: item.title, en: item.title },
      caption: {
        ar: `صورة حقيقية مضافة من ${item.source} — ${item.credit}`,
        en: `Verified photograph added from ${item.source} — ${item.credit}`,
      },
      category: 'launch',
      url: item.url,
      source: item.source,
      sourceUrl: item.sourceUrl,
      license: item.license,
      credit: item.credit,
      verified: true,
      lastChecked: new Date().toISOString().slice(0, 10),
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <header className="space-y-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-mono text-blue-700 dark:text-sky-400 uppercase tracking-wider">
              NASA · Wikimedia Commons · {store.media.length} {isAr ? 'صورة حقيقية فريدة' : 'Unique Verified Photos'}
            </p>
            <h1 className="text-3xl md:text-4xl font-serif font-semibold text-slate-900 dark:text-slate-100">
              {isAr ? 'مركز الصور والمخططات الموثقة' : 'Verified Photography & Media Archive'}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
              {isAr
                ? 'جميع الصور فوتوغرافية حقيقية مستمدة مباشرة من أرشيف NASA وWikimedia Commons مع توثيق المصدر والترخيص، وإمكانية التكبير وفحص صلاحية الروابط مباشرةً عبر الخادم.'
                : 'Every photograph is an authentic archival image sourced from NASA Image Library and Wikimedia Commons with explicit source attribution, license data, zoom inspection, and real server-side link health verification.'}
            </p>
          </div>

          <button
            type="button"
            onClick={handleVerifyBatch}
            disabled={checking}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-white bg-slate-900 hover:bg-blue-700 dark:bg-sky-500 dark:text-slate-950 rounded-md transition-colors disabled:opacity-60 cursor-pointer whitespace-nowrap shrink-0"
          >
            {checking ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
            <span>{checking ? (isAr ? 'جاري فحص الروابط...' : 'Checking Links...') : (isAr ? 'فحص روابط الصور' : 'Verify Image Links')}</span>
          </button>
        </div>

        {checkSummary && (
          <p className="text-xs font-mono text-blue-700 dark:text-sky-400 pt-1">{checkSummary}</p>
        )}

        <div className="flex flex-wrap gap-1.5 pt-2">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCat(c.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                cat === c.id
                  ? 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </header>

      {/* Live NASA & Wikimedia Commons Discovery Panel */}
      <section className="p-6 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              {isAr ? 'البحث المباشر عن صور حقيقية جديدة من NASA وWikimedia Commons' : 'Live Search: NASA & Wikimedia Commons'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isAr ? 'أضف صوراً جديدة موثقة إلى مكتبة الموسوعة مباشرةً' : 'Discover and add authentic archival images straight to the encyclopedia'}
            </p>
          </div>
          <div className="flex gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-md">
            {(['all', 'nasa', 'wiki'] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSearchSource(s)}
                className={`px-2.5 py-1 text-xs font-medium rounded cursor-pointer ${
                  searchSource === s
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {s === 'all' ? (isAr ? 'الكل' : 'Both') : s === 'nasa' ? 'NASA' : 'Wikimedia'}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleLiveSearch} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
            <input
              type="text"
              value={liveQuery}
              onChange={(e) => setLiveQuery(e.target.value)}
              placeholder={isAr ? 'مثال: Ariane 6 launch أو Apollo 11 Saturn V...' : 'e.g. Ariane 6 launch, Apollo 11, Space Shuttle...'}
              className="w-full ps-9 pe-4 py-2.5 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md"
            />
          </div>
          <button
            type="submit"
            disabled={searching}
            className="px-5 py-2.5 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 dark:bg-sky-500 dark:text-slate-950 rounded-md transition-colors cursor-pointer whitespace-nowrap disabled:opacity-60"
          >
            {searching ? (isAr ? 'جاري البحث...' : 'Searching...') : (isAr ? 'جلب الصور' : 'Search Archives')}
          </button>
        </form>

        {liveResults.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-3 border-t border-slate-200 dark:border-slate-800">
            {liveResults.slice(0, 8).map((item) => (
              <div key={item.id} className="border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex flex-col">
                <div className="aspect-[16/10] overflow-hidden">
                  <VerifiedImage
                    src={item.url}
                    alt={item.title}
                    source={item.source}
                    sourceUrl={item.sourceUrl}
                    license={item.license}
                    credit={item.credit}
                    lang={lang}
                    onZoom={onZoom}
                    className="w-full h-full"
                  />
                </div>
                <div className="p-3 flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{item.source}</p>
                    <p className="text-xs font-medium text-slate-900 dark:text-slate-100 line-clamp-2 mt-0.5">{item.title}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => addLiveAsset(item)}
                    className="w-full inline-flex items-center justify-center gap-1 px-2.5 py-1.5 text-xs font-medium text-white bg-slate-900 hover:bg-blue-700 dark:bg-sky-500 dark:text-slate-950 rounded cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{isAr ? 'إضافة للمكتبة' : 'Add to Archive'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Main Verified Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((m) => {
          const check = healthMap[m.url];
          return (
            <figure
              key={m.id}
              className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 flex flex-col overflow-hidden"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <VerifiedImage
                  src={m.url}
                  alt={m.title[lang]}
                  title={m.title[lang]}
                  source={m.source}
                  sourceUrl={m.sourceUrl}
                  license={m.license}
                  credit={m.credit}
                  lang={lang}
                  onZoom={onZoom}
                  className="w-full h-full"
                />
              </div>
              <figcaption className="p-4 flex-1 flex flex-col justify-between gap-2 text-xs">
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    <span>{m.category}</span>
                    {check && (
                      <span className={check.ok ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}>
                        {check.ok ? `HTTP ${check.status} · ${check.latencyMs}ms` : check.error || 'Error'}
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-1 line-clamp-2">
                    {m.title[lang]}
                  </p>
                  <p className="text-slate-500 dark:text-slate-400 mt-1">{m.credit} · {m.license}</p>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                  <span className="text-[11px] font-mono text-slate-400">{m.source}</span>
                  <a
                    href={m.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-blue-700 dark:text-sky-400 hover:underline font-medium"
                  >
                    <span>{isAr ? 'المصدر' : 'Source'}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </div>
  );
};
