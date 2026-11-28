export interface ServiceData {
  number: string;
  tag: string;
  title: string;
  description: string;
  tone: "accent" | "ink" | "card";
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  tag: string;
  badge?: {
    variant: "accent" | "dark";
    text?: string;
  };
}

export interface WhyCard {
  icon: string;
  title: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
}
