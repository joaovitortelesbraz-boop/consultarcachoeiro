import {
  Activity,
  Apple,
  Baby,
  Bone,
  Brain,
  Building2,
  CalendarCheck,
  ClipboardCheck,
  Flower2,
  HandHeart,
  Heart,
  HeartPulse,
  Layers,
  Scan,
  Sparkles,
  Stethoscope,
  type LucideIcon,
} from 'lucide-react';

const icons: Record<string, LucideIcon> = {
  'heart-pulse': HeartPulse,
  baby: Baby,
  'flower-2': Flower2,
  sparkles: Sparkles,
  bone: Bone,
  stethoscope: Stethoscope,
  apple: Apple,
  brain: Brain,
  activity: Activity,
  scan: Scan,
  heart: Heart,
  'clipboard-check': ClipboardCheck,
  'hand-heart': HandHeart,
  layers: Layers,
  'building-2': Building2,
  'calendar-check': CalendarCheck,
};

type Props = {
  name: string;
  size?: number;
  className?: string;
};

export function Icon({ name, size = 22, className }: Props) {
  const Comp = icons[name] ?? Stethoscope;
  return <Comp size={size} className={className} aria-hidden="true" strokeWidth={1.75} />;
}
