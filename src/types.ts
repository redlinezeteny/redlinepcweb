export type Lang = 'en' | 'hu';
export type Theme = 'light' | 'dark';
export type ViewId =
  | 'home'
  | 'about'
  | 'services'
  | 'work'
  | 'contact'
  | 'privacy'
  | 'legal';
export type ServiceCode =
  | 'cleaning'
  | 'repaste'
  | 'upgrade'
  | 'windows'
  | 'maintenance'
  | 'build'
  | 'console'
  | 'diagnostics';

export type BudgetTierId = '250-400' | '400-650' | '650+';

export interface BuildPhoto {
  id: string;
  src: string;
  posClass: string;
  slideLabelKey: string;
  tabLabelKey: string;
  altKey: string;
}

export interface ServiceRow {
  id: string;
  code: ServiceCode;
  titleKey: string;
  descKey: string;
  priceKey: string;
  noteKey?: string;
}

export interface ServiceCategory {
  id: string;
  index: string;
  titleKey: string;
  subtitleKey?: string;
  rows: ServiceRow[];
  footerNoteKey?: string;
}

export interface ServiceHighlightCard {
  id: string;
  code: ServiceCode;
  src: string;
  altKey: string;
  titleKey: string;
  descKey: string;
  priceKey: string;
}

export interface AboutValue {
  index: string;
  titleKey: string;
  descKey: string;
}

export interface TeamMember {
  id: string;
  name: string;
  roleKey: string;
  specialtyKey: string;
  bioKey: string;
}

export interface BusinessHourRow {
  id: string;
  dayKey: string;
  hoursKey: string;
}

export interface PolicySection {
  index: string;
  titleKey: string;
  bodyKey: string;
}

export interface WorkflowStep {
  index: string;
  titleKey: string;
  descKey: string;
  timeKey: string;
}

export interface BudgetTier {
  id: BudgetTierId;
  labelKey: string;
  descKey: string;
  prefillKey: string;
}

export interface FaqItem {
  id: string;
  questionKey: string;
  answerKey: string;
}

export interface CalculatorSelection {
  cleaning: boolean;
  repaste: boolean;
  upgradeCount: 0 | 1 | 2 | 3;
  windows: boolean;
  maintenance: boolean;
  diagnostics: boolean;
}

