export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  features: string[];
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface Integration {
  id: string;
  name: string;
  logo: string;
  category: "crm" | "calendar" | "automation" | "industry";
}

export interface Stat {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
}

export interface NavLink {
  href: string;
  label: string;
  children?: NavLink[];
}

export interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  message: string;
  industry?: string;
}
