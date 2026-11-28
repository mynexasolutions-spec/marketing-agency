export type ThemeMode = 'light' | 'dark';

export interface NavLinkItem {
  label: string;
  href: string;
  action?: 'theme-light' | 'theme-dark' | 'open-audit' | 'open-case' | 'open-article';
  targetId?: string;
}

export interface NavColumn {
  title: string;
  items: NavLinkItem[];
}

export interface NavMenuItem {
  label: string;
  href: string;
  isMegaMenu?: boolean;
  columns?: NavColumn[];
  items?: NavLinkItem[];
}

export interface ServiceItem {
  id: string;
  number: string;
  navTitle: string;
  headline: string;
  bullets: string[];
  image: string;
  imageAlt: string;
  iconKey: 'paid-ads' | 'seo' | 'cro' | 'automation' | 'analytics';
}

export interface CaseStudyItem {
  id: string;
  title: string;
  category: string;
  metric: string;
  description: string;
  image: string;
  featured?: boolean;
  outcomes: string[];
  channels: string[];
}

export interface TeamMemberItem {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  specialties: string[];
}

export interface ProcessStepItem {
  number: string;
  title: string;
  description: string;
  avatar: string;
}

export interface JournalArticleItem {
  id: string;
  category: string;
  title: string;
  author: string;
  date: string;
  image: string;
  excerpt: string;
  keyTakeaways: string[];
}

export interface StatItem {
  prefix?: string;
  count: string;
  suffix: string;
  label: string;
}

export interface BrandLogoSlide {
  logo: string;
  src: string;
  name?: string;
}

export interface BrandTile {
  delay: string;
  hideOnMd?: boolean;
  slides: BrandLogoSlide[];
}

export type ActiveModalState =
  | { type: 'audit'; source?: string }
  | { type: 'case-study'; item: CaseStudyItem }
  | { type: 'article'; item: JournalArticleItem }
  | { type: 'team'; item: TeamMemberItem }
  | { type: 'legal'; title: 'Term & Conditions' | 'Privacy Policy' | 'Terms of Use' | 'Refund Policy' }
  | null;
