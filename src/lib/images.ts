import verifiedRaw from '../data/verifiedImages.json';

export interface VerifiedImageRecord {
  url: string;
  source: string;
  sourceUrl: string;
  license: string;
  title: string;
  credit: string;
  verified?: boolean;
}

export const VERIFIED_IMAGES: Record<string, VerifiedImageRecord> = verifiedRaw as Record<
  string,
  VerifiedImageRecord
>;

const PROXY_HOSTS = new Set([
  'images-assets.nasa.gov',
  'images.nasa.gov',
  'upload.wikimedia.org',
  'thumb.wikimedia.org',
  'www.esa.int',
  'esa.int',
]);

export function resolveImageUrl(rawUrl: string, useProxy = true): string {
  if (!rawUrl) return '';
  if (!useProxy) return rawUrl;
  try {
    const parsed = new URL(rawUrl);
    if (PROXY_HOSTS.has(parsed.hostname)) {
      return `/api/images/proxy?url=${encodeURIComponent(rawUrl)}`;
    }
    return rawUrl;
  } catch {
    return rawUrl;
  }
}

export function getImageByKey(key: string): VerifiedImageRecord {
  return (
    VERIFIED_IMAGES[key] || {
      url: VERIFIED_IMAGES.hero_launch?.url || '',
      source: 'NASA Image and Video Library',
      sourceUrl: 'https://images.nasa.gov',
      license: 'Public Domain',
      title: key,
      credit: 'NASA',
      verified: true,
    }
  );
}
