import React, { useEffect } from 'react';
import { X, ExternalLink } from 'lucide-react';
import type { LightboxPayload } from './VerifiedImage';
import type { Language } from '../types/encyclopedia';

interface LightboxProps {
  payload: LightboxPayload | null;
  lang: Language;
  onClose: () => void;
}

export const Lightbox: React.FC<LightboxProps> = ({ payload, lang, onClose }) => {
  useEffect(() => {
    if (!payload) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [payload, onClose]);

  if (!payload) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={payload.title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/92 backdrop-blur-sm p-4 md:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl max-h-[90vh] flex flex-col bg-slate-900 border border-slate-700/80 rounded-lg overflow-hidden shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-slate-800">
          <p className="text-sm font-medium text-slate-100 truncate">{payload.title}</p>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <X className="w-4 h-4" />
            <span>{lang === 'ar' ? 'إغلاق' : 'Close'}</span>
          </button>
        </div>

        <div className="flex-1 min-h-0 flex items-center justify-center bg-black p-4 overflow-auto">
          <img
            src={payload.url}
            alt={payload.title}
            referrerPolicy="no-referrer"
            className="max-h-[68vh] w-auto object-contain rounded-sm"
          />
        </div>

        <div className="px-5 py-3.5 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
          <div className="flex flex-wrap items-center gap-2 font-mono">
            <span>{payload.source}</span>
            <span aria-hidden="true">·</span>
            <span>{payload.credit}</span>
            <span aria-hidden="true">·</span>
            <span>{payload.license}</span>
          </div>
          {payload.sourceUrl && (
            <a
              href={payload.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sky-400 hover:text-sky-300 hover:underline font-medium whitespace-nowrap shrink-0"
            >
              <span>{lang === 'ar' ? 'المصدر الأصلي الموثق' : 'Verified Original Source'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
