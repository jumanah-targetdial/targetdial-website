import {
  Stethoscope,
  Scale,
  Shield,
  Heart,
  Building2,
  Phone,
  PhoneOutgoing,
  Users,
  Bell,
  BarChart3,
  Link2,
  Sparkles,
  LucideIcon,
} from "lucide-react";

export const allIcons: Record<string, LucideIcon> = {
  Stethoscope,
  Scale,
  Shield,
  Heart,
  Building2,
  Phone,
  PhoneOutgoing,
  Users,
  Bell,
  BarChart3,
  Link2,
  Sparkles,
};

export function getIcon(iconName: string): LucideIcon {
  return allIcons[iconName] || Phone;
}

export function getUseCaseIcon(iconName: string): LucideIcon {
  return allIcons[iconName] || Building2;
}

export function getServiceIcon(iconName: string): LucideIcon {
  return allIcons[iconName] || Phone;
}
