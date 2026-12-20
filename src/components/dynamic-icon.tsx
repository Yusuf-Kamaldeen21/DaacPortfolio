import {
  BarChart3,
  BookOpen,
  Briefcase,
  Building2,
  ClipboardCheck,
  Compass,
  Cpu,
  Database,
  FlaskConical,
  Globe2,
  GraduationCap,
  HeartPulse,
  Landmark,
  LineChart,
  ShoppingBag,
  Sprout,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  BarChart3,
  BookOpen,
  Briefcase,
  Building2,
  ClipboardCheck,
  Compass,
  Cpu,
  Database,
  FlaskConical,
  Globe2,
  GraduationCap,
  HeartPulse,
  Landmark,
  LineChart,
  ShoppingBag,
  Sprout,
  TrendingUp,
};

export function DynamicIcon({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICON_MAP[name] || BarChart3;
  return <Icon className={className} aria-hidden="true" />;
}
