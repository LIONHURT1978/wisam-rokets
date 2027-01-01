import React, { useState } from 'react';
import { Maximize2, ExternalLink } from 'lucide-react';
import { getImageByKey, resolveImageUrl } from '../lib/images';
import type { Language } from '../types/encyclopedia';

export interface LightboxPayload {
  url: string;
  title: string;
  source: string;
  sourceUrl?: string;
  license: string;
  credit: string;
}

interface VerifiedImageProps {
  imageKey?: string;
  src?: string;
  alt: string;
  title?: string;
  source?: string;
  sourceUrl?: string;
  license?: string;
  credit?: string;
  className?: string;
  imgClassName?: string;
  lang: Language;
  showCaption?: boolean;
  onZoom?: (payload: LightboxPayload) => void;
  priority?: boolean;
}

export const VerifiedImage: React.FC<VerifiedImageProps> = ({
  imageKey,
  src,
  alt,
  title,
  source,
  sourceUrl,
  license,
  credit,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  lang,
  showCaption = false,
  onZoom,
  priority = false,
}) => {
  const meta = imageKey ? getImageByKey(imageKey) : undefined;
  const rawUrl = src || meta?.url || '';
  const resolvedSource = source || meta?.source || 'NASA / Wikimedia Commons';
  const resolvedSourceUrl = sourceUrl || meta?.sourceUrl;
  const resolvedLicense = license || meta?.license || 'Public Domain / CC';
  const resolvedCredit = credit || meta?.credit || resolvedSource;
  const resolvedTitle = title || meta?.title || alt;

  // Attempt 0: server proxy (solves hotlinking & rate limits). Attempt 1: direct URL.
  const [attempt, setAttempt] = useState(0);
  const [loaded, setLoaded] = useState(false);

  const activeUrl = attempt === 0 ? resolveImageUrl(rawUrl, true) : rawUrl;

  const handleError = () => {
    if (attempt === 0 && rawUrl) {
      setAttempt(1);
    }
  };

  const handleOpenZoom = () => {
    if (onZoom && rawUrl) {
      onZoom({
        url: resolveImageUrl(rawUrl, true),
        title: resolvedTitle,
        source: resolvedSource,
        sourceUrl: resolvedSourceUrl,
        license: resolvedLicense,
        credit: resolvedCredit,
      });
    }
  };

  return (
    <figure className={`relative group ${className}`}>
      <div className="relative w-full h-full overflow-hidden bg-slate-200 dark:bg-slate-800/80">
        {!loaded && (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-slate-200 via-slate-100 to-slate-200 dark:from-slate-800 dark:via-slate-900 dark:to-slate-800 animate-pulse"
          />
        )}
        <img
          src={activeUrl}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          onLoad={() => setLoaded(true)}
          onError={handleError}
          className={`${imgClassName} transition-transform duration-500 ease-out ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${onZoom ? 'group-hover:scale-[1.03]' : ''}`}
        />
        {onZoom && (
          <button
            type="button"
            onClick={handleOpenZoom}
            aria-label={lang === 'ar' ? 'تكبير الصورة' : 'Zoom photograph'}
            className="absolute bottom-3 end-3 flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-white bg-slate-950/75 hover:bg-slate-950/90 backdrop-blur-sm rounded-md opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'تكبير' : 'Inspect'}</span>
          </button>
        )}
      </div>

      {showCaption && (
        <figcaption className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span className="font-normal leading-relaxed">{resolvedTitle}</span>
          <span className="flex items-center gap-1.5 font-mono text-[11px] text-slate-500 dark:text-slate-400 shrink-0">
            <span>{resolvedCredit}</span>
            <span aria-hidden="true">·</span>
            <span>{resolvedLicense}</span>
            {resolvedSourceUrl && (
              <a
                href={resolvedSourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 text-blue-700 dark:text-sky-400 hover:underline"
                aria-label={lang === 'ar' ? 'فتح المصدر' : 'Open source'}
              >
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </span>
        </figcaption>
      )}
    </figure>
  );
};
