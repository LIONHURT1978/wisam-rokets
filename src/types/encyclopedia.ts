export type Language = 'ar' | 'en';
export type Theme = 'light' | 'dark';
export type DomainScope = 'space' | 'civil' | 'research' | 'defense';
export type KnowledgeLevel = 'foundational' | 'intermediate' | 'academic';

export interface BilingualText {
  ar: string;
  en: string;
}

export interface BilingualList {
  ar: string[];
  en: string[];
}

export interface ReferenceItem {
  id: string;
  title: string;
  organization: string;
  url: string;
  year?: string;
}

export interface MediaAsset {
  id: string;
  key: string;
  title: BilingualText;
  caption: BilingualText;
  category: 'launch' | 'facility' | 'engine' | 'spacecraft' | 'historical' | 'scientist' | 'defense' | 'research';
  url: string;
  source: string;
  sourceUrl: string;
  license: string;
  credit: string;
  relatedType?: string;
  relatedId?: string;
  verified?: boolean;
  lastChecked?: string;
}

export interface ComponentItem {
  name: BilingualText;
  function: BilingualText;
}

export interface RocketType {
  id: string;
  order: number;
  domain: DomainScope;
  knowledgeLevel: KnowledgeLevel;
  title: BilingualText;
  shortTitle: BilingualText;
  subtitle: BilingualText;
  definition: BilingualText;
  history: BilingualText;
  uses: BilingualList;
  classification: BilingualText;
  generalSpecs: {
    typicalEra: string;
    primaryMedium: BilingualText;
    guidanceClass: BilingualText;
    propulsionClass: BilingualText;
  };
  physicsPrinciples: BilingualText;
  technologies: BilingualList;
  mainComponents: ComponentItem[];
  advantages: BilingualList;
  limitations: BilingualList;
  imageKey: string;
  diagramType: 'orbital' | 'satellite' | 'ballistic' | 'cruise' | 'defense' | 'sounding';
  references: ReferenceItem[];
  lastUpdated: string;
}

export interface CountryProfile {
  id: string;
  code: string;
  name: BilingualText;
  region: BilingualText;
  coordinates: { x: number; y: number; lat: number; lng: number };
  firstOrbitalYear: number | null;
  activeSpaceAgency: string;
  officialWebsite: string;
  domainFocus: DomainScope[];
  overview: BilingualText;
  history: BilingualText;
  institutions: BilingualList;
  spacePrograms: BilingualList;
  knownCategories: BilingualList;
  manufacturers: string[];
  achievements: BilingualList;
  imageKey: string;
  references: ReferenceItem[];
  lastUpdated: string;
}

export interface CompanyProfile {
  id: string;
  name: string;
  acronym?: string;
  countryId: string;
  countryName: BilingualText;
  headquarters: BilingualText;
  founded: number;
  type: 'commercial' | 'defense_aerospace' | 'space_agency' | 'joint_venture';
  officialWebsite: string;
  officialContact: string;
  history: BilingualText;
  specialties: BilingualList;
  majorPrograms: BilingualList;
  imageKey: string;
  references: ReferenceItem[];
  lastUpdated: string;
}

export interface ScientistProfile {
  id: string;
  name: BilingualText;
  nationality: BilingualText;
  birthYear: number;
  deathYear: number | null;
  specialty: BilingualText;
  educationAndCareer: BilingualText;
  achievements: BilingualList;
  contributions: BilingualText;
  imageKey: string;
  references: ReferenceItem[];
  lastUpdated: string;
}

export interface HistoryMilestone {
  id: string;
  year: number;
  displayYear: BilingualText;
  era: 'ancient' | 'pioneers' | 'wwii' | 'cold_war' | 'modern';
  title: BilingualText;
  summary: BilingualText;
  significance: BilingualText;
  region: BilingualText;
  imageKey: string;
  source: ReferenceItem;
}

export interface ScienceModule {
  id: string;
  order: number;
  knowledgeLevel: KnowledgeLevel;
  title: BilingualText;
  summary: BilingualText;
  content: BilingualText;
  keyConcepts: BilingualList;
  imageKey: string;
  diagramKey?: 'newton' | 'propulsion' | 'staging' | 'aerodynamics' | 'gnc' | 'ecosystem';
  references: ReferenceItem[];
  lastUpdated: string;
}

export interface ResearchReport {
  id: string;
  title: BilingualText;
  organization: string;
  year: number;
  category: BilingualText;
  knowledgeLevel: KnowledgeLevel;
  summary: BilingualText;
  url: string;
  imageKey: string;
}

export interface CustomArticle {
  id: string;
  title: BilingualText;
  category: string;
  domain: DomainScope;
  knowledgeLevel: KnowledgeLevel;
  summary: BilingualText;
  body: BilingualText;
  imageUrl: string;
  imageCredit: string;
  references: ReferenceItem[];
  lastUpdated: string;
}

export interface EncyclopediaStore {
  rocketTypes: RocketType[];
  countries: CountryProfile[];
  companies: CompanyProfile[];
  scientists: ScientistProfile[];
  history: HistoryMilestone[];
  scienceModules: ScienceModule[];
  researchReports: ResearchReport[];
  media: MediaAsset[];
  globalReferences: ReferenceItem[];
  customArticles: CustomArticle[];
  updatedAt: string;
}

export type ActiveRoute =
  | { view: 'home' }
  | { view: 'types'; id?: string }
  | { view: 'history' }
  | { view: 'countries'; id?: string }
  | { view: 'companies'; id?: string }
  | { view: 'science'; id?: string }
  | { view: 'scientists'; id?: string }
  | { view: 'media' }
  | { view: 'explore' }
  | { view: 'references' }
  | { view: 'cms' }
  | { view: 'search'; query: string };
