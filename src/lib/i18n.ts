import type { DomainScope, KnowledgeLevel, Language } from '../types/encyclopedia';

export function t(lang: Language, ar: string, en: string): string {
  return lang === 'ar' ? ar : en;
}

export function domainLabel(domain: DomainScope, lang: Language): string {
  const map: Record<DomainScope, { ar: string; en: string }> = {
    space: { ar: 'الفضاء والإطلاق المداري', en: 'Space & Orbital' },
    civil: { ar: 'مدني وعلمي', en: 'Civil & Science' },
    research: { ar: 'بحثي وتجريبي', en: 'Research' },
    defense: { ar: 'تاريخي ودفاعي', en: 'Historical & Defense' },
  };
  return map[domain][lang];
}

export function knowledgeLevelLabel(level: KnowledgeLevel, lang: Language): string {
  const map: Record<KnowledgeLevel, { ar: string; en: string }> = {
    foundational: { ar: 'تمهيدي', en: 'Foundational' },
    intermediate: { ar: 'متوسط', en: 'Intermediate' },
    academic: { ar: 'أكاديمي متقدم', en: 'Academic' },
  };
  return map[level][lang];
}

export function companyTypeLabel(
  type: 'commercial' | 'defense_aerospace' | 'space_agency' | 'joint_venture',
  lang: Language
): string {
  const map = {
    commercial: { ar: 'شركة فضاء تجارية', en: 'Commercial Launch' },
    defense_aerospace: { ar: 'صناعات طيران وفضاء ودفاع', en: 'Aerospace & Defense' },
    space_agency: { ar: 'وكالة / مؤسسة حكومية', en: 'State Space Agency' },
    joint_venture: { ar: 'مشروع صناعي مشترك', en: 'Joint Venture' },
  };
  return map[type][lang];
}
