export type Layout =
  | 'title'       // hero title, subtitle, lingu.no footer
  | 'hook'        // big question + 4 pillar cards + intro paragraph
  | 'grid'        // title + 3-5 feature cards
  | 'compare'     // two columns: "I dag" vs "Med Intora"
  | 'hero-stats'  // 3 big stat blocks + paragraph
  | 'cta';        // closing call-to-action with contact card

export interface Pillar {
  iconName: string;
  title: string;
  subtitle?: string;
}

export interface Stat {
  value: string;
  label: string;
  sub?: string;
}

export interface Feature {
  iconName: string;
  title: string;
  body: string;
}

export interface Contact {
  name: string;
  email: string;
  role: string;
}

export interface CompareColumn {
  heading: string;
  items: string[];
}

export interface SlideData {
  id: number;
  layout: Layout;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  body?: string;
  pillars?: Pillar[];
  features?: Feature[];
  stats?: Stat[];
  compareLeft?: CompareColumn;
  compareRight?: CompareColumn;
  iconName?: string;
  footer?: string;
  contact?: Contact;
  speakerScript: string;
  bgClass: string;
  accentClass: string;
}
