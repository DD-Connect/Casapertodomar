// Lijnicoontjes (SVG-inhoud) voor de kernfeiten, voorzieningen en contactgegevens.
export const FEIT_ICONEN = [
  '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.4"/><path d="M15.5 14.2c3 .2 5.5 2.7 5.5 5.8"/>',
  '<path d="M3 18V8M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.8"/>',
  '<path d="M3 12h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z"/><path d="M6 12V5a2 2 0 0 1 4 0"/><path d="M7 19l-1 2M17 19l1 2"/>',
  '<path d="M3 13h18v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z"/><path d="M8 9c0-1.5 1-1.5 1-3M12 9c0-1.5 1-1.5 1-3M16 9c0-1.5 1-1.5 1-3"/>',
  '<circle cx="5" cy="18" r="2.2"/><circle cx="19" cy="18" r="2.2"/><path d="M7.2 18h9.6L15 4h3"/>',
];

export const VOORZ_ICONEN: Record<string, string> = {
  jacuzzi: '<path d="M4 17h24v4a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6z"/><path d="M10 12c0-2 1.4-2 1.4-4.5M16 12c0-2 1.4-2 1.4-4.5M22 12c0-2 1.4-2 1.4-4.5"/>',
  badkamer: '<path d="M6 28V8a4 4 0 0 1 8 0v1"/><path d="M10 9h8"/><path d="M12 13v1.5M15 13v1.5M18 13v1.5M13.5 17v1.5M16.5 17v1.5M15 21v1.5"/><path d="M4 28h24"/>',
  tv: '<rect x="3" y="7" width="26" height="17" rx="2"/><path d="M11 28h10M13 7l-3-4M19 7l3-4"/><path d="M14 12v7l5-3.5z"/>',
  step: '<circle cx="7" cy="24" r="3"/><circle cx="25" cy="24" r="3"/><path d="M10 24h12l-2-18h4"/><path d="M20 6h-3"/>',
  bbq: '<path d="M5 14h22a11 9 0 0 1-22 0z"/><path d="M10 23l-3 6M22 23l3 6M16 23v6"/><path d="M11 10c0-2 1.4-2 1.4-4M16 10c0-2 1.4-2 1.4-4M21 10c0-2 1.4-2 1.4-4"/>',
  airco: '<rect x="3" y="6" width="26" height="10" rx="2"/><path d="M7 12h18"/><path d="M10 21c1 2-1 3 0 5M16 21c1 2-1 3 0 5M22 21c1 2-1 3 0 5"/>',
  koffie: '<path d="M7 13h15v6a7 7 0 0 1-7 7h-1a7 7 0 0 1-7-7z"/><path d="M22 15h2a3 3 0 0 1 0 6h-2.5"/><path d="M5 28h20"/><path d="M12 5c-1 2 1 3 0 5M16 5c-1 2 1 3 0 5"/>',
};

export const IG = '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/>';
export const MAIL = '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5 12 13l8.5-6.5"/>';
export const TEL = '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>';

export const VLAG: Record<string, string> = {
  nl: '<svg viewBox="0 0 3 2" aria-hidden="true"><path fill="#AE1C28" d="M0 0h3v.67H0z"/><path fill="#fff" d="M0 .67h3v.66H0z"/><path fill="#21468B" d="M0 1.33h3V2H0z"/></svg>',
  en: '<svg viewBox="0 0 60 30" aria-hidden="true"><path fill="#012169" d="M0 0h60v30H0z"/><path stroke="#fff" stroke-width="6" d="M0 0l60 30M60 0L0 30"/><path stroke="#C8102E" stroke-width="2" d="M0 0l60 30M60 0L0 30"/><path stroke="#fff" stroke-width="10" d="M30 0v30M0 15h60"/><path stroke="#C8102E" stroke-width="6" d="M30 0v30M0 15h60"/></svg>',
  de: '<svg viewBox="0 0 5 3" aria-hidden="true"><path d="M0 0h5v1H0z"/><path fill="#D00" d="M0 1h5v1H0z"/><path fill="#FFCE00" d="M0 2h5v1H0z"/></svg>',
};
export const TAALNAAM: Record<string, string> = { nl: 'Nederlands', en: 'English', de: 'Deutsch' };
