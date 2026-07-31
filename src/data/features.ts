import {
  Zap,
  Sparkles,
  Smartphone,
  Search,
  ShieldCheck,
  Bot,
  type LucideIcon,
} from 'lucide-react';
import type { TranslationKey } from '@/i18n/types';

export interface FeatureItem {
  key: string;
  titleKey: TranslationKey;
  descKey: TranslationKey;
  icon: LucideIcon;
}

export const features: FeatureItem[] = [
  {
    key: 'fast',
    titleKey: 'why.fast.title',
    descKey: 'why.fast.desc',
    icon: Zap,
  },
  {
    key: 'premium',
    titleKey: 'why.premium.title',
    descKey: 'why.premium.desc',
    icon: Sparkles,
  },
  {
    key: 'responsive',
    titleKey: 'why.responsive.title',
    descKey: 'why.responsive.desc',
    icon: Smartphone,
  },
  {
    key: 'seo',
    titleKey: 'why.seo.title',
    descKey: 'why.seo.desc',
    icon: Search,
  },
  {
    key: 'secure',
    titleKey: 'why.secure.title',
    descKey: 'why.secure.desc',
    icon: ShieldCheck,
  },
  {
    key: 'ai',
    titleKey: 'why.ai.title',
    descKey: 'why.ai.desc',
    icon: Bot,
  },
];
