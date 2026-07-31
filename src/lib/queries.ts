import { supabase } from './supabase';
import type {
  ServiceRow,
  ServiceInput,
  PortfolioRow,
  PortfolioInput,
  PricingRow,
  PricingInput,
  TestimonialRow,
  TestimonialInput,
  FaqRow,
  FaqInput,
  ContactSubmissionRow,
  SiteSettingsRow,
  SiteSettingsInput,
} from './db-types';

const ORDER = { ascending: true } as const;

export const queries = {
  // ----- Services -----
  listServices: async (): Promise<ServiceRow[]> => {
    if (!supabase) return [];
    const { data, error } = await supabase
      .from('services')
      .select('*')
      .order('sort_order', ORDER);
    if (error) throw error;
    return data ?? [];
  },
  createService: async (input: ServiceInput): Promise<ServiceRow> => {
    if (!supabase) throw new Error('Database not configured');
    const { data, error } = await supabase
      .from('services')
      .insert(input)
      .select()
      .single();
    if (error) throw error;
    return data;
  },
  updateService: async (id: string, input: Partial<ServiceInput>): Promise<ServiceRow> => {
    if (!supabase) throw new Error('Database not configured');
    const { data, error } = await supabase
      .from('services')
      .update({ ...input, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },
  deleteService: async (id: string): Promise<void> => {
    if (!supabase) throw new Error('Database not configured');
    const { error } = await supabase.from('services').delete().eq('id', id);
    if (error) throw error;
  },

  // ----- Portfolio -----
  listPortfolio: async (): Promise<PortfolioRow[]> => {
    if (!supabase) return [];
    const { data, error } = await supabase
      .from('portfolio_projects')
      .select('*')
      .order('sort_order', ORDER);
    if (error) throw error;
    return data ?? [];
  },
  createPortfolio: async (input: PortfolioInput): Promise<PortfolioRow> => {
    if (!supabase) throw new Error('Database not configured');
    const { data, error } = await supabase
      .from('portfolio_projects')
      .insert(input)
      .select()
      .single();
    if (error) throw error;
    return data;
  },
  updatePortfolio: async (
    id: string,
    input: Partial<PortfolioInput>,
  ): Promise<PortfolioRow> => {
    if (!supabase) throw new Error('Database not configured');
    const { data, error } = await supabase
      .from('portfolio_projects')
      .update(input)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },
  deletePortfolio: async (id: string): Promise<void> => {
    if (!supabase) throw new Error('Database not configured');
    const { error } = await supabase.from('portfolio_projects').delete().eq('id', id);
    if (error) throw error;
  },

  // ----- Pricing -----
  listPricing: async (): Promise<PricingRow[]> => {
    if (!supabase) return [];
    const { data, error } = await supabase
      .from('pricing_plans')
      .select('*')
      .order('sort_order', ORDER);
    if (error) throw error;
    return data ?? [];
  },
  createPricing: async (input: PricingInput): Promise<PricingRow> => {
    if (!supabase) throw new Error('Database not configured');
    const { data, error } = await supabase
      .from('pricing_plans')
      .insert(input)
      .select()
      .single();
    if (error) throw error;
    return data;
  },
  updatePricing: async (id: string, input: Partial<PricingInput>): Promise<PricingRow> => {
    if (!supabase) throw new Error('Database not configured');
    const { data, error } = await supabase
      .from('pricing_plans')
      .update(input)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },
  deletePricing: async (id: string): Promise<void> => {
    if (!supabase) throw new Error('Database not configured');
    const { error } = await supabase.from('pricing_plans').delete().eq('id', id);
    if (error) throw error;
  },

  // ----- Testimonials -----
  listTestimonials: async (): Promise<TestimonialRow[]> => {
    if (!supabase) return [];
    const { data, error } = await supabase
      .from('testimonials')
      .select('*')
      .order('sort_order', ORDER);
    if (error) throw error;
    return data ?? [];
  },
  createTestimonial: async (input: TestimonialInput): Promise<TestimonialRow> => {
    if (!supabase) throw new Error('Database not configured');
    const { data, error } = await supabase
      .from('testimonials')
      .insert(input)
      .select()
      .single();
    if (error) throw error;
    return data;
  },
  updateTestimonial: async (
    id: string,
    input: Partial<TestimonialInput>,
  ): Promise<TestimonialRow> => {
    if (!supabase) throw new Error('Database not configured');
    const { data, error } = await supabase
      .from('testimonials')
      .update(input)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },
  deleteTestimonial: async (id: string): Promise<void> => {
    if (!supabase) throw new Error('Database not configured');
    const { error } = await supabase.from('testimonials').delete().eq('id', id);
    if (error) throw error;
  },

  // ----- FAQs -----
  listFaqs: async (): Promise<FaqRow[]> => {
    if (!supabase) return [];
    const { data, error } = await supabase
      .from('faqs')
      .select('*')
      .order('sort_order', ORDER);
    if (error) throw error;
    return data ?? [];
  },
  createFaq: async (input: FaqInput): Promise<FaqRow> => {
    if (!supabase) throw new Error('Database not configured');
    const { data, error } = await supabase
      .from('faqs')
      .insert(input)
      .select()
      .single();
    if (error) throw error;
    return data;
  },
  updateFaq: async (id: string, input: Partial<FaqInput>): Promise<FaqRow> => {
    if (!supabase) throw new Error('Database not configured');
    const { data, error } = await supabase
      .from('faqs')
      .update(input)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },
  deleteFaq: async (id: string): Promise<void> => {
    if (!supabase) throw new Error('Database not configured');
    const { error } = await supabase.from('faqs').delete().eq('id', id);
    if (error) throw error;
  },

  // ----- Contact submissions -----
  listSubmissions: async (): Promise<ContactSubmissionRow[]> => {
    if (!supabase) return [];
    const { data, error } = await supabase
      .from('contact_submissions')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data ?? [];
  },
  updateSubmissionStatus: async (
    id: string,
    status: ContactSubmissionRow['status'],
  ): Promise<void> => {
    if (!supabase) throw new Error('Database not configured');
    const { error } = await supabase
      .from('contact_submissions')
      .update({ status })
      .eq('id', id);
    if (error) throw error;
  },
  deleteSubmission: async (id: string): Promise<void> => {
    if (!supabase) throw new Error('Database not configured');
    const { error } = await supabase.from('contact_submissions').delete().eq('id', id);
    if (error) throw error;
  },

  // ----- Site settings -----
  getSettings: async (): Promise<SiteSettingsRow | null> => {
    if (!supabase) return null;
    const { data, error } = await supabase
      .from('site_settings')
      .select('*')
      .eq('id', 1)
      .maybeSingle();
    if (error) throw error;
    return data;
  },
  upsertSettings: async (input: SiteSettingsInput): Promise<SiteSettingsRow> => {
    if (!supabase) throw new Error('Database not configured');
    const { data, error } = await supabase
      .from('site_settings')
      .upsert({ id: 1, ...input, updated_at: new Date().toISOString() })
      .select()
      .single();
    if (error) throw error;
    return data;
  },
};
