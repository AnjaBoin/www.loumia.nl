// Available languages and their names
export const languages = {
  de: 'Deutsch',
  en: 'English',
  nl: 'Nederlands',
};

export const defaultLang = 'de';

// All interface texts per language
export const ui = {
  de: {
    'nav.preflight': 'Über mich',
    'nav.logbook': 'Projekte',
    'nav.checklist': 'Fähigkeiten',
    'nav.atc': 'Kontakt',
    'hero.subtitle': 'Neugier hat kein Ziel. Nur neue Richtungen.',
    'hero.logbook': 'Logbuch öffnen',
    'hero.terminal': 'Terminal ausprobieren',
    'preflight.title': 'Über mich',
    'preflight.intro': 'Über 20 Jahre in der Luft, jetzt im Code. Klicke auf einen Punkt meiner Route.',
    'logbook.title': 'Projekte',
    'logbook.intro': 'Mein Flugbuch: jedes Projekt ist ein Flug. Klicke auf einen Eintrag für Details.',
    'project.back': '← Zurück zum Logbuch',
    'project.github': 'Code auf GitHub',
    'wip.text': 'Diese Seite ist noch im Bau. Die Startfreigabe folgt in Kürze.',
    'wip.back': '← Zurück zur Startseite',
  },
  en: {
    'nav.preflight': 'About me',
    'nav.logbook': 'Projects',
    'nav.checklist': 'Skills',
    'nav.atc': 'Contact',
    'hero.subtitle': 'Curiosity has no destination. Only new directions.',
    'hero.logbook': 'Open logbook',
    'hero.terminal': 'Try the terminal',
    'preflight.title': 'About me',
    'preflight.intro': 'More than twenty years in the air, now in code. Click a waypoint on my route.',
    'logbook.title': 'Projects',
    'logbook.intro': 'My logbook: every project is a flight. Click an entry for details.',
    'project.back': '← Back to logbook',
    'project.github': 'Code on GitHub',
    'wip.text': 'This page is still under construction. Takeoff clearance expected shortly.',
    'wip.back': '← Back to the homepage',
  },
  nl: {
    'nav.preflight': 'Over mij',
    'nav.logbook': 'Projecten',
    'nav.checklist': 'Vaardigheden',
    'nav.atc': 'Contact',
    'hero.subtitle': 'Nieuwsgierigheid heeft geen bestemming. Alleen nieuwe richtingen.',
    'hero.logbook': 'Logboek openen',
    'hero.terminal': 'Probeer de terminal',
    'preflight.title': 'Over mij',
    'preflight.intro': 'Ruim twintig jaar in de lucht, nu in code. Klik op een waypoint van mijn route.',
    'logbook.title': 'Projecten',
    'logbook.intro': 'Mijn logboek: elk project is een vlucht. Klik op een regel voor de details.',
    'project.back': '← Terug naar logboek',
    'project.github': 'Code op GitHub',
    'wip.text': 'Deze pagina is nog in aanbouw. Startvrijgave volgt binnenkort.',
    'wip.back': '← Terug naar de homepage',
  },
} as const;

type Lang = keyof typeof ui;

// Read the language from the first part of the URL, e.g. /en/...
export function getLangFromUrl(url: URL): Lang {
  const [, firstSegment] = url.pathname.split('/');
  if (firstSegment in ui) return firstSegment as Lang;
  return defaultLang;
}

// Returns a function t() that looks up texts in the current language
export function useTranslations(lang: Lang) {
  return function t(key: keyof (typeof ui)[typeof defaultLang]) {
    return ui[lang][key] || ui[defaultLang][key];
  };
}

// Adds the language prefix to a path, except for the default language
export function localizePath(lang: string, path: string) {
  if (lang === defaultLang) return path;
  return path === '/' ? `/${lang}/` : `/${lang}${path}`;
}

// Returns the current path without the language prefix, e.g. /en/preflight -> /preflight
export function getPathWithoutLang(url: URL) {
  const [, firstSegment, ...rest] = url.pathname.split('/');
  if (firstSegment in ui) return '/' + rest.join('/');
  return url.pathname;
}