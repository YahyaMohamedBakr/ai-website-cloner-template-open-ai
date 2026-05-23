export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface Card {
  title: string;
  description: string;
  image?: string;
  link?: string;
}

export interface Section {
  id: string;
  name: string;
  component: string;
}
