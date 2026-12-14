// Talen, adressen per taal en hulpfuncties: haalt de juiste content per taal op en formatteert prijzen.
import tekstenNl from './content/nl/teksten.json';
import tekstenEn from './content/en/teksten.json';
import tekstenDe from './content/de/teksten.json';
import voorzNl from './content/nl/voorzieningen.json';
import voorzEn from './content/en/voorzieningen.json';
import voorzDe from './content/de/voorzieningen.json';
import goedNl from './content/nl/goed-om-te-weten.json';
import goedEn from './content/en/goed-om-te-weten.json';
import goedDe from './content/de/goed-om-te-weten.json';
import faqNl from './content/nl/faq.json';
import faqEn from './content/en/faq.json';
import faqDe from './content/de/faq.json';
import prijzen from './content/prijzen.json';

export type Lang = 'nl' | 'en' | 'de';
export const LANGS: Lang[] = ['nl', 'en', 'de'];

export const SITE = 'https://www.casapertodomar.com';
export const EMAIL = 'casapertodomar@gmail.com';
export const TELEFOON = '+31 6 10557842';
export const TELEFOON_LINK = '+31610557842';
export const INSTAGRAM = 'https://www.instagram.com/casapertodomar/';
export const AL_NUMMER = '122195/AL';
export const GA_ID = 'G-VY8Q4W1R9P';
export const MAILCHIMP =
  'https://casapertodomar.us4.list-manage.com/subscribe/post?u=bfede028c14e4dad243243647&id=93683a3fde&f_id=001c6ceaf0';
export const ADRES = {
  straat: 'Rua Dr. Manuel Eusébio Ramires 67',
  postcode: '8700-458',
  plaats: 'Olhão',
  regio: 'Faro',
  land: 'PT',
  lat: 37.0259352,
  lng: -7.8387854,
};
export const MAPS_LINK =
  'https://www.google.com/maps/search/?api=1&query=Rua+Dr.+Manuel+Eus%C3%A9bio+Ramires+67%2C+8700-458+Olh%C3%A3o%2C+Portugal';
export const MAPS_EMBED =
  'https://www.google.com/maps?q=Rua+Dr.+Manuel+Eus%C3%A9bio+Ramires+67,+8700-458+Olh%C3%A3o,+Portugal&z=16&output=embed';

export const ROUTES: Record<Lang, { home: string; bedankt: string; privacy: string; voorwaarden: string }> = {
  nl: { home: '/', bedankt: '/bedankt/', privacy: '/privacy/', voorwaarden: '/voorwaarden/' },
  en: { home: '/en/', bedankt: '/en/thank-you/', privacy: '/en/privacy/', voorwaarden: '/en/terms/' },
  de: { home: '/de/', bedankt: '/de/danke/', privacy: '/de/datenschutz/', voorwaarden: '/de/agb/' },
};

export const LOCALE: Record<Lang, string> = { nl: 'nl_NL', en: 'en_GB', de: 'de_DE' };

const TEKSTEN = { nl: tekstenNl, en: tekstenEn, de: tekstenDe };
const VOORZ = { nl: voorzNl, en: voorzEn, de: voorzDe };
const GOED = { nl: goedNl, en: goedEn, de: goedDe };
const FAQ = { nl: faqNl, en: faqEn, de: faqDe };

export const t = (lang: Lang) => TEKSTEN[lang] as typeof tekstenNl & { juridisch: { vertaalNoot?: string } };
export const voorzieningen = (lang: Lang) => VOORZ[lang];
export const goedOmTeWeten = (lang: Lang) => GOED[lang];
export const faq = (lang: Lang) => FAQ[lang];
export { prijzen };

/** Bedrag in de notatie van de taal: NL "€ 150", EN "€150", DE "150 €". */
export function euro(lang: Lang, bedrag: number | string): string {
  if (lang === 'de') return `${bedrag} €`;
  if (lang === 'en') return `€${bedrag}`;
  return `€ ${bedrag}`;
}

/** Vervangt {nachten} en {belasting} in een tekst. */
export function vul(lang: Lang, tekst: string): string {
  return tekst
    .replaceAll('{nachten}', String(prijzen.minimaalNachten))
    .replaceAll('{belasting}', (prijzen.toeristenbelasting as Record<Lang, string>)[lang]);
}

/** De drie taalversies van een paginasoort, voor hreflang en de taalkeuze. */
export function alternatieven(soort: keyof (typeof ROUTES)['nl']) {
  return LANGS.map((l) => ({ lang: l, href: ROUTES[l][soort], url: SITE + ROUTES[l][soort] }));
}
