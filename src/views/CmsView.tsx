import React, { useState } from 'react';
import { Trash2, Plus, RotateCcw, ShieldCheck, RefreshCw, Save, Check } from 'lucide-react';
import type {
  CustomArticle,
  DomainScope,
  EncyclopediaStore,
  KnowledgeLevel,
  Language,
  ReferenceItem,
} from '../types/encyclopedia';

interface CmsViewProps {
  store: EncyclopediaStore;
  onUpdateStore: (next: EncyclopediaStore) => Promise<void>;
  onResetStore: () => Promise<void>;
  lang: Language;
}

export const CmsView: React.FC<CmsViewProps> = ({ store, onUpdateStore, onResetStore, lang }) => {
  const isAr = lang === 'ar';
  const [tab, setTab] = useState<'articles' | 'references' | 'media' | 'health'>('articles');
  const [savedNotice, setSavedNotice] = useState('');
  const [checking, setChecking] = useState(false);
  const [auditResults, setAuditResults] = useState<
    Array<{ url: string; ok: boolean; status: number; latencyMs: number; error?: string }>
  >([]);

  // New Article form
  const [titleAr, setTitleAr] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [category, setCategory] = useState('Space Launch');
  const [domain, setDomain] = useState<DomainScope>('space');
  const [level, setLevel] = useState<KnowledgeLevel>('foundational');
  const [summaryAr, setSummaryAr] = useState('');
  const [summaryEn, setSummaryEn] = useState('');
  const [bodyAr, setBodyAr] = useState('');
  const [bodyEn, setBodyEn] = useState('');
  const [imageUrl, setImageUrl] = useState(store.media[0]?.url || '');
  const [imageCredit, setImageCredit] = useState('NASA Image Library');

  // New Reference form
  const [refTitle, setRefTitle] = useState('');
  const [refOrg, setRefOrg] = useState('');
  const [refUrl, setRefUrl] = useState('');
  const [refYear, setRefYear] = useState('2026');

  const notify = (msg: string) => {
    setSavedNotice(msg);
    setTimeout(() => setSavedNotice(''), 3500);
  };

  const handleAddArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleAr.trim() && !titleEn.trim()) return;
    const article: CustomArticle = {
      id: `art-${Date.now()}`,
      title: { ar: titleAr.trim() || titleEn.trim(), en: titleEn.trim() || titleAr.trim() },
      category,
      domain,
      knowledgeLevel: level,
      summary: { ar: summaryAr.trim() || summaryEn.trim(), en: summaryEn.trim() || summaryAr.trim() },
      body: { ar: bodyAr.trim() || bodyEn.trim(), en: bodyEn.trim() || bodyAr.trim() },
      imageUrl: imageUrl.trim(),
      imageCredit: imageCredit.trim() || 'Official Archive',
      references: [],
      lastUpdated: new Date().toISOString().slice(0, 10),
    };
    const next: EncyclopediaStore = {
      ...store,
      customArticles: [article, ...store.customArticles],
      updatedAt: new Date().toISOString(),
    };
    await onUpdateStore(next);
    setTitleAr('');
    setTitleEn('');
    setSummaryAr('');
    setSummaryEn('');
    setBodyAr('');
    setBodyEn('');
    notify(isAr ? 'تم حفظ المقال الجديد في قاعدة البيانات بنجاح.' : 'Article saved successfully.');
  };

  const handleDeleteArticle = async (id: string) => {
    const next: EncyclopediaStore = {
      ...store,
      customArticles: store.customArticles.filter((a) => a.id !== id),
      updatedAt: new Date().toISOString(),
    };
    await onUpdateStore(next);
    notify(isAr ? 'تم حذف المقال.' : 'Article deleted.');
  };

  const handleAddReference = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!refTitle.trim() || !refUrl.trim()) return;
    const item: ReferenceItem = {
      id: `gr-${Date.now()}`,
      title: refTitle.trim(),
      organization: refOrg.trim() || 'Official Source',
      url: refUrl.trim(),
      year: refYear.trim() || '2026',
    };
    const next: EncyclopediaStore = {
      ...store,
      globalReferences: [item, ...store.globalReferences],
      updatedAt: new Date().toISOString(),
    };
    await onUpdateStore(next);
    setRefTitle('');
    setRefOrg('');
    setRefUrl('');
    notify(isAr ? 'تمت إضافة المرجع الموثق.' : 'Reference added.');
  };

  const handleDeleteReference = async (id: string) => {
    const next: EncyclopediaStore = {
      ...store,
      globalReferences: store.globalReferences.filter((r) => r.id !== id),
      updatedAt: new Date().toISOString(),
    };
    await onUpdateStore(next);
  };

  const handleDeleteMedia = async (id: string) => {
    const next: EncyclopediaStore = {
      ...store,
      media: store.media.filter((m) => m.id !== id),
      updatedAt: new Date().toISOString(),
    };
    await onUpdateStore(next);
    notify(isAr ? 'تم تحديث مكتبة الصور.' : 'Media archive updated.');
  };

  const handleRunHealthAudit = async () => {
    setChecking(true);
    try {
      const urls = store.media.slice(0, 50).map((m) => m.url);
      const res = await fetch('/api/images/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ urls }),
      });
      const data = await res.json();
      setAuditResults(data.results || []);
    } catch {
      setAuditResults([]);
    } finally {
      setChecking(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div className="space-y-2">
          <p className="text-xs font-mono text-blue-700 dark:text-sky-400 uppercase tracking-wider">
            {isAr ? 'لوحة التحرير وإدارة البيانات (دون الحاجة لتسجيل حساب)' : 'Content Management Console (No Login Required)'}
          </p>
          <h1 className="text-3xl md:text-4xl font-serif font-semibold text-slate-900 dark:text-slate-100">
            {isAr ? 'إدارة محتوى الموسوعة والمكتبة البصرية' : 'Encyclopedia Content Manager'}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
            {isAr ? 'آخر حفظ:' : 'Last updated:'} {new Date(store.updatedAt).toLocaleString()}
          </p>
        </div>

        <button
          type="button"
          onClick={onResetStore}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{isAr ? 'استعادة البيانات الافتراضية' : 'Reset to Defaults'}</span>
        </button>
      </header>

      {savedNotice && (
        <div className="flex items-center gap-2 px-4 py-3 text-sm text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 rounded-md">
          <Check className="w-4 h-4 shrink-0" />
          <span>{savedNotice}</span>
        </div>
      )}

      {/* Tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-200 dark:border-slate-800 pb-4">
        {([
          { id: 'articles', label: isAr ? `المقالات المضافة (${store.customArticles.length})` : `Custom Articles (${store.customArticles.length})` },
          { id: 'references', label: isAr ? `المصادر (${store.globalReferences.length})` : `References (${store.globalReferences.length})` },
          { id: 'media', label: isAr ? `إدارة الصور (${store.media.length})` : `Media Library (${store.media.length})` },
          { id: 'health', label: isAr ? 'فحص الروابط المعطوبة' : 'Broken-Link Audit' },
        ] as const).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              tab === t.id
                ? 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'articles' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form onSubmit={handleAddArticle} className="lg:col-span-6 space-y-4 p-6 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Plus className="w-4 h-4" />
              <span>{isAr ? 'إضافة مقال علمي أو تاريخي جديد' : 'Add New Encyclopedia Article'}</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                value={titleAr}
                onChange={(e) => setTitleAr(e.target.value)}
                placeholder={isAr ? 'العنوان بالعربية' : 'Title (Arabic)'}
                className="px-3 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md"
              />
              <input
                type="text"
                value={titleEn}
                onChange={(e) => setTitleEn(e.target.value)}
                placeholder={isAr ? 'العنوان بالإنجليزية' : 'Title (English)'}
                className="px-3 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <select value={domain} onChange={(e) => setDomain(e.target.value as DomainScope)} className="px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md">
                <option value="space">{isAr ? 'الفضاء' : 'Space'}</option>
                <option value="civil">{isAr ? 'مدني وعلمي' : 'Civil'}</option>
                <option value="research">{isAr ? 'بحثي' : 'Research'}</option>
                <option value="defense">{isAr ? 'تاريخي / دفاعي' : 'Defense'}</option>
              </select>
              <select value={level} onChange={(e) => setLevel(e.target.value as KnowledgeLevel)} className="px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md">
                <option value="foundational">{isAr ? 'تمهيدي' : 'Foundational'}</option>
                <option value="intermediate">{isAr ? 'متوسط' : 'Intermediate'}</option>
                <option value="academic">{isAr ? 'أكاديمي' : 'Academic'}</option>
              </select>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder={isAr ? 'التصنيف الفرعي' : 'Subcategory'}
                className="px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md"
              />
            </div>

            <input
              type="text"
              value={summaryAr}
              onChange={(e) => setSummaryAr(e.target.value)}
              placeholder={isAr ? 'ملخص قصير بالعربية' : 'Short summary (Arabic)'}
              className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md"
            />
            <input
              type="text"
              value={summaryEn}
              onChange={(e) => setSummaryEn(e.target.value)}
              placeholder={isAr ? 'ملخص قصير بالإنجليزية' : 'Short summary (English)'}
              className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md"
            />
            <textarea
              rows={3}
              value={bodyAr}
              onChange={(e) => setBodyAr(e.target.value)}
              placeholder={isAr ? 'نص المقال بالعربية...' : 'Article body (Arabic)...'}
              className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md"
            />
            <textarea
              rows={3}
              value={bodyEn}
              onChange={(e) => setBodyEn(e.target.value)}
              placeholder={isAr ? 'نص المقال بالإنجليزية...' : 'Article body (English)...'}
              className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://images-assets.nasa.gov/..."
                className="px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md"
              />
              <input
                type="text"
                value={imageCredit}
                onChange={(e) => setImageCredit(e.target.value)}
                placeholder={isAr ? 'مصدر الصورة' : 'Image credit'}
                className="px-3 py-2 text-xs bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 dark:bg-sky-500 dark:text-slate-950 rounded-md cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>{isAr ? 'حفظ المقال' : 'Save Article'}</span>
            </button>
          </form>

          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              {isAr ? 'المقالات المحفوظة عبر لوحة الإدارة' : 'Published Custom Articles'}
            </h2>
            {store.customArticles.length === 0 ? (
              <div className="p-8 border border-dashed border-slate-300 dark:border-slate-700 text-center text-sm text-slate-500 dark:text-slate-400">
                {isAr ? 'لا توجد مقالات مضافة يدوياً بعد. يمكنك إضافة مقال جديد باستخدام النموذج المجاور.' : 'No custom articles added yet. Use the form to add your first bilingual entry.'}
              </div>
            ) : (
              <div className="space-y-3">
                {store.customArticles.map((art) => (
                  <div key={art.id} className="p-4 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 flex justify-between gap-4">
                    <div className="space-y-1">
                      <p className="text-xs font-mono text-slate-500 dark:text-slate-400">{art.category} · {art.lastUpdated}</p>
                      <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">{art.title[lang]}</h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400">{art.summary[lang]}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteArticle(art.id)}
                      aria-label={isAr ? 'حذف' : 'Delete'}
                      className="p-2 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded self-start cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {tab === 'references' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form onSubmit={handleAddReference} className="lg:col-span-5 space-y-4 p-6 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 self-start">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{isAr ? 'إضافة مرجع علمي جديد' : 'Add Reference Source'}</h2>
            <input type="text" value={refTitle} onChange={(e) => setRefTitle(e.target.value)} placeholder={isAr ? 'عنوان المصدر' : 'Title'} className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md" required />
            <input type="text" value={refOrg} onChange={(e) => setRefOrg(e.target.value)} placeholder={isAr ? 'الجهة / المؤسسة' : 'Organization'} className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md" required />
            <input type="url" value={refUrl} onChange={(e) => setRefUrl(e.target.value)} placeholder="https://..." className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md" required />
            <input type="text" value={refYear} onChange={(e) => setRefYear(e.target.value)} placeholder="2026" className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-md" />
            <button type="submit" className="px-5 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 dark:bg-sky-500 dark:text-slate-950 rounded-md cursor-pointer">
              {isAr ? 'إضافة المرجع' : 'Add Reference'}
            </button>
          </form>

          <div className="lg:col-span-7 overflow-x-auto border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50">
            <table className="w-full text-xs text-start border-collapse">
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {store.globalReferences.map((r) => (
                  <tr key={r.id}>
                    <td className="py-3 px-4 font-medium text-slate-900 dark:text-slate-100">{r.title}</td>
                    <td className="py-3 px-4 text-slate-500">{r.organization}</td>
                    <td className="py-3 px-4 font-mono tabular-nums">{r.year}</td>
                    <td className="py-3 px-4 text-end">
                      <button type="button" onClick={() => handleDeleteReference(r.id)} className="text-rose-600 hover:underline cursor-pointer">
                        {isAr ? 'حذف' : 'Remove'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'media' && (
        <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50">
          <table className="w-full text-xs text-start border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 font-mono text-slate-500">
                <th className="py-3 px-4 text-start">{isAr ? 'المفتاح' : 'Key'}</th>
                <th className="py-3 px-4 text-start">{isAr ? 'العنوان' : 'Title'}</th>
                <th className="py-3 px-4 text-start">{isAr ? 'المصدر' : 'Source'}</th>
                <th className="py-3 px-4 text-start">{isAr ? 'إجراء' : 'Action'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {store.media.map((m) => (
                <tr key={m.id}>
                  <td className="py-2.5 px-4 font-mono text-slate-500">{m.key}</td>
                  <td className="py-2.5 px-4 font-medium text-slate-900 dark:text-slate-100 max-w-xs truncate">{m.title[lang]}</td>
                  <td className="py-2.5 px-4 text-slate-500">{m.source}</td>
                  <td className="py-2.5 px-4">
                    <button type="button" onClick={() => handleDeleteMedia(m.id)} className="text-rose-600 hover:underline cursor-pointer">
                      {isAr ? 'إزالة' : 'Remove'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'health' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 p-5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                {isAr ? 'فحص مباشر لصلاحية روابط الصور الخارجية' : 'Real-Time Server Image Link Audit'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isAr ? 'يتحقق الخادم من حالة HTTP ونوع المحتوى وزمن الاستجابة لكل صورة.' : 'Server tests HTTP status, image MIME type, and latency for each asset.'}
              </p>
            </div>
            <button
              type="button"
              onClick={handleRunHealthAudit}
              disabled={checking}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-white bg-slate-900 hover:bg-blue-700 dark:bg-sky-500 dark:text-slate-950 rounded-md cursor-pointer disabled:opacity-60"
            >
              {checking ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
              <span>{checking ? (isAr ? 'جاري الفحص...' : 'Auditing...') : (isAr ? 'بدء الفحص الآن' : 'Run Audit Now')}</span>
            </button>
          </div>

          {auditResults.length > 0 && (
            <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50">
              <table className="w-full text-xs text-start border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 font-mono text-slate-500">
                    <th className="py-3 px-4 text-start">{isAr ? 'الحالة' : 'Status'}</th>
                    <th className="py-3 px-4 text-start">HTTP</th>
                    <th className="py-3 px-4 text-start">{isAr ? 'الزمن' : 'Latency'}</th>
                    <th className="py-3 px-4 text-start">{isAr ? 'الرابط' : 'URL'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {auditResults.map((r) => (
                    <tr key={r.url}>
                      <td className="py-2.5 px-4 font-semibold">
                        <span className={r.ok ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}>
                          {r.ok ? (isAr ? 'سليم' : 'Healthy') : (isAr ? 'معطوب' : 'Issue')}
                        </span>
                      </td>
                      <td className="py-2.5 px-4 font-mono tabular-nums">{r.status || 'ERR'}</td>
                      <td className="py-2.5 px-4 font-mono tabular-nums">{r.latencyMs}ms</td>
                      <td className="py-2.5 px-4 font-mono truncate max-w-md text-slate-600 dark:text-slate-400">{r.url}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
