import {
  Compass,
  Lightbulb,
  PenTool,
  Code2,
  Rocket,
  LifeBuoy,
  type LucideIcon,
} from 'lucide-react';
import type { TranslationKey } from '@/i18n/types';

export interface ProcessStep {
  key: string;
  titleKey: TranslationKey;
  descKey: TranslationKey;
  icon: LucideIcon;
}

export const processSteps: ProcessStep[] = [
  {
    key: 'discovery',
    titleKey: 'process.discovery.title',
    descKey: 'process.discovery.desc',
    icon: Compass,
  },
  {
    key: 'strategy',
    titleKey: 'process.strategy.title',
    descKey: 'process.strategy.desc',
    icon: Lightbulb,
  },
  {
    key: 'design',
    titleKey: 'process.design.title',
    descKey: 'process.design.desc',
    icon: PenTool,
  },
  {
    key: 'development',
    titleKey: 'process.development.title',
    descKey: 'process.development.desc',
    icon: Code2,
  },
  {
    key: 'launch',
    titleKey: 'process.launch.title',
    descKey: 'process.launch.desc',
    icon: Rocket,
  },
  {
    key: 'support',
    titleKey: 'process.support.title',
    descKey: 'process.support.desc',
    icon: LifeBuoy,
  },
];
