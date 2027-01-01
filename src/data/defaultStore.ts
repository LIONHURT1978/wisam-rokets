import { COMPANIES } from './companies';
import { COUNTRIES } from './countries';
import { GLOBAL_REFERENCES, HISTORY_MILESTONES, RESEARCH_REPORTS, SCIENCE_MODULES } from './historyAndScience';
import { ROCKET_TYPES } from './rocketTypes';
import { SCIENTISTS } from './scientists';
import { VERIFIED_IMAGES } from '../lib/images';
import type { EncyclopediaStore, MediaAsset } from '../types/encyclopedia';

function categoryFromKey(key: string): MediaAsset['category'] {
  if (key.startsWith('sci_')) return 'scientist';
  if (key.startsWith('hist_')) return 'historical';
  if (key.startsWith('eng_')) return 'engine';
  if (key === 'hero_facility' || key === 'hero_control') return 'facility';
  if (key.includes('ballistic') || key.includes('cruise') || key.includes('interceptor') || key.includes('air_to_air') || key.includes('naval') || key.includes('anti_')) {
    return 'defense';
  }
  if (key.includes('research') || key.includes('civil') || key.includes('jwst') || key.includes('artemis')) return 'research';
  if (key.startsWith('co_') || key.startsWith('country_')) return 'launch';
  return 'launch';
}

export function buildDefaultMediaAssets(): MediaAsset[] {
  const seen = new Set<string>();
  const assets: MediaAsset[] = [];

  for (const [key, rec] of Object.entries(VERIFIED_IMAGES)) {
    if (!rec.url || seen.has(rec.url)) continue;
    seen.add(rec.url);
    assets.push({
      id: `media-${key}`,
      key,
      title: {
        ar: rec.title,
        en: rec.title,
      },
      caption: {
        ar: `صورة موثقة من ${rec.source} — ${rec.credit}`,
        en: `Documented photograph from ${rec.source} — ${rec.credit}`,
      },
      category: categoryFromKey(key),
      url: rec.url,
      source: rec.source,
      sourceUrl: rec.sourceUrl,
      license: rec.license,
      credit: rec.credit,
      verified: rec.verified ?? true,
      lastChecked: '2026-11-18',
    });
  }

  return assets;
}

export function createDefaultStore(): EncyclopediaStore {
  return {
    rocketTypes: ROCKET_TYPES,
    countries: COUNTRIES,
    companies: COMPANIES,
    scientists: SCIENTISTS,
    history: HISTORY_MILESTONES,
    scienceModules: SCIENCE_MODULES,
    researchReports: RESEARCH_REPORTS,
    media: buildDefaultMediaAssets(),
    globalReferences: GLOBAL_REFERENCES,
    customArticles: [],
    updatedAt: '2026-11-18T12:00:00.000Z',
  };
}
