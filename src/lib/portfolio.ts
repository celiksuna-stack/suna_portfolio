// Both languages share the same links, section anchors and contact topics.
export type Lang = 'tr' | 'en';
export type Text = Record<Lang, string>;
export const words = (tr: string, en: string): Text => ({ tr, en });
export const inLanguage = (lang: Lang) => (tr: string, en: string) => (lang === 'tr' ? tr : en);
export const asset = (name: string) => (process.env.NEXT_PUBLIC_BASE_PATH || '') + '/art/' + name + '.webp';
export const contact = {
  // Optional, public business channels supplied at build time.
  email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL?.trim(),
  tel: process.env.NEXT_PUBLIC_BUSINESS_PHONE?.trim(),
  linkedin: 'https://www.linkedin.com/in/suna-celik-a4335b35/',
};

export const navigation = [
  { id: 'biography', name: words('Ana sayfa', 'Home') },
  { id: 'skills', name: words('Uzmanlıklarım', 'Expertise') },
  { id: 'experience', name: words('Deneyimim', 'Experience') },
  { id: 'gallery', name: words('Notlarım', 'Notes') },
];

export const topics = {
  general: words('Tanışma ve iş birliği', 'Introduction and collaboration'),
  imports: words('İthalat ve tedarik', 'Imports and sourcing'),
  exports: words('İhracat ve pazar araştırması', 'Exports and market research'),
  projects: words('Teşvikler ve YYS', 'Incentives and AEO'),
  references: words('Referans talebi', 'Professional references'),
};
export type Topic = keyof typeof topics;
export type Write = (topic: Topic) => void;
export type SectionProps = { lang: Lang; write: Write };
