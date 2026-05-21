/**
 * AppIcon : mapping centralisé `icon name` -> composant Lucide.
 *
 * On expose ici seulement les icônes utilisées dans l'app. Tout nouvel ajout
 * passe par ce fichier pour rester traçable.
 */

import {
  Ban,
  BookOpen,
  Briefcase,
  Building2,
  Calculator,
  Car,
  Castle,
  CloudSun,
  Coffee,
  Compass,
  Flame,
  Gamepad2,
  Hand,
  Landmark,
  Leaf,
  Luggage,
  MessageCircle,
  MoonStar,
  Mountain,
  Navigation,
  Plane,
  RotateCw,
  Smartphone,
  Sparkles,
  Sprout,
  Star,
  Train,
  TreePine,
  UtensilsCrossed,
  Wallet,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export type IconName =
  | 'greetings'
  | 'restaurant'
  | 'transport'
  | 'numbers'
  | 'payment'
  | 'directions'
  | 'tea'
  | 'taxi'
  | 'app'
  | 'no'
  | 'spice'
  | 'rideshare'
  | 'lucky'
  | 'discover'
  | 'basics'
  | 'rebuilding'
  | 'minutes-low'
  | 'minutes-medium'
  | 'minutes-high'
  | 'minutes-pro'
  | 'travel-yes'
  | 'travel-no'
  | 'city-beijing'
  | 'city-shanghai'
  | 'city-chengdu'
  | 'city-xian'
  | 'city-hongkong'
  | 'city-guilin'
  | 'style-casual'
  | 'style-serious'
  | 'style-travel'
  | 'sparkles'
  | 'star';

const MAP: Record<IconName, LucideIcon> = {
  greetings: Hand,
  restaurant: UtensilsCrossed,
  transport: Train,
  numbers: Calculator,
  payment: Wallet,
  directions: Compass,
  tea: Coffee,
  taxi: Car,
  app: Smartphone,
  no: Ban,
  spice: Flame,
  rideshare: Navigation,
  lucky: Star,
  discover: Sprout,
  basics: Compass,
  rebuilding: RotateCw,
  'minutes-low': Coffee,
  'minutes-medium': CloudSun,
  'minutes-high': Flame,
  'minutes-pro': Mountain,
  'travel-yes': Plane,
  'travel-no': MessageCircle,
  'city-beijing': Castle,
  'city-shanghai': Building2,
  'city-chengdu': Leaf,
  'city-xian': Landmark,
  'city-hongkong': MoonStar,
  'city-guilin': TreePine,
  'style-casual': Gamepad2,
  'style-serious': BookOpen,
  'style-travel': Luggage,
  sparkles: Sparkles,
  star: Star,
};

interface AppIconProps {
  name: IconName;
  size?: number;
  className?: string;
  strokeWidth?: number;
  'aria-hidden'?: boolean;
}

export function AppIcon({ name, size = 20, className, strokeWidth = 1.75, ...rest }: AppIconProps) {
  const Icon = MAP[name];
  if (!Icon) return null;
  return <Icon size={size} strokeWidth={strokeWidth} className={cn('shrink-0', className)} aria-hidden {...rest} />;
}
