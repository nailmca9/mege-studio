export type PortfolioCategory =
  | 'healthcare'
  | 'clinics'
  | 'corporate'
  | 'restaurants'
  | 'landing';

export interface ServiceRow {
  id: string;
  icon: string;
  sort_order: number;
  title_en: string;
  title_ar: string;
  description_en: string;
  description_ar: string;
  created_at: string;
  updated_at: string;
}

export interface ServiceInput {
  icon: string;
  sort_order: number;
  title_en: string;
  title_ar: string;
  description_en: string;
  description_ar: string;
}

export interface PortfolioRow {
  id: string;
  category: PortfolioCategory;
  image_url: string | null;
  project_url: string | null;
  sort_order: number;
  title_en: string;
  title_ar: string;
  description_en: string;
  description_ar: string;
  created_at: string;
}

export interface PortfolioInput {
  category: PortfolioCategory;
  image_url: string | null;
  project_url: string | null;
  sort_order: number;
  title_en: string;
  title_ar: string;
  description_en: string;
  description_ar: string;
}

export interface PricingRow {
  id: string;
  name_en: string;
  name_ar: string;
  tagline_en: string;
  tagline_ar: string;
  price_monthly: number | null;
  price_yearly: number | null;
  currency: string;
  features_en: string[];
  features_ar: string[];
  featured: boolean;
  cta_en: string;
  cta_ar: string;
  sort_order: number;
  created_at: string;
}

export interface PricingInput {
  name_en: string;
  name_ar: string;
  tagline_en: string;
  tagline_ar: string;
  price_monthly: number | null;
  price_yearly: number | null;
  currency: string;
  features_en: string[];
  features_ar: string[];
  featured: boolean;
  cta_en: string;
  cta_ar: string;
  sort_order: number;
}

export interface TestimonialRow {
  id: string;
  client_name: string;
  client_name_ar: string;
  company: string;
  role: string;
  role_ar: string;
  star_rating: number;
  review_text_en: string;
  review_text_ar: string;
  avatar_url: string | null;
  sort_order: number;
  created_at: string;
}

export interface TestimonialInput {
  client_name: string;
  client_name_ar: string;
  company: string;
  role: string;
  role_ar: string;
  star_rating: number;
  review_text_en: string;
  review_text_ar: string;
  avatar_url: string | null;
  sort_order: number;
}

export interface FaqRow {
  id: string;
  question_en: string;
  question_ar: string;
  answer_en: string;
  answer_ar: string;
  sort_order: number;
  created_at: string;
}

export interface FaqInput {
  question_en: string;
  question_ar: string;
  answer_en: string;
  answer_ar: string;
  sort_order: number;
}

export interface ContactSubmissionRow {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  service: string | null;
  budget: string | null;
  message: string;
  status: 'new' | 'read' | 'replied' | 'archived';
  created_at: string;
}

export interface SiteSettingsRow {
  id: number;
  logo_url: string | null;
  phone: string | null;
  whatsapp: string | null;
  email: string | null;
  address_en: string | null;
  address_ar: string | null;
  google_maps_embed: string | null;
  working_hours_en: string | null;
  working_hours_ar: string | null;
  social_twitter: string | null;
  social_linkedin: string | null;
  social_instagram: string | null;
  social_github: string | null;
  updated_at: string;
}

export interface SiteSettingsInput {
  logo_url: string | null;
  phone: string | null;
  whatsapp: string | null;
  email: string | null;
  address_en: string | null;
  address_ar: string | null;
  google_maps_embed: string | null;
  working_hours_en: string | null;
  working_hours_ar: string | null;
  social_twitter: string | null;
  social_linkedin: string | null;
  social_instagram: string | null;
  social_github: string | null;
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'healthcare',
  'clinics',
  'corporate',
  'restaurants',
  'landing',
];

export const CURRENCIES = ['USD', 'SAR', 'AED', 'EUR', 'GBP'] as const;
