export enum Language {
  NL = 'nl',
  EN = 'en',
  TR = 'tr',
  PL = 'pl',
  BG = 'bg',
  AR = 'ar',
  DE = 'de',
  HU = 'hu',
  FR = 'fr',
}

export const LanguageLabels: Record<Language, string> = {
  [Language.NL]: 'NL',
  [Language.EN]: 'EN',
  [Language.TR]: 'TR',
  [Language.PL]: 'PL',
  [Language.BG]: 'BG',
  [Language.AR]: 'AR',
  [Language.DE]: 'DE',
  [Language.HU]: 'HU',
  [Language.FR]: 'FR',
};

export const rtlLanguages: Language[] = [Language.AR];

export enum ServiceFormType {
  Registration = 'registration',
  Administration = 'administration',
  VAT = 'vat',
  Annual = 'annual',
  Payroll = 'payroll',
  Consultation = 'consultation',
  Audit = 'audit',
  Callback = 'callback',
  Financing = 'financing',
  ExpressPost = 'express_post',
}

export interface HeroSlide {
  id: string;
  image: string;
  subtitleKey: string;
  titleKey: string;
  descriptionKey: string;
}