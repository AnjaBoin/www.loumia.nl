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
    'checklist.title': 'Fähigkeiten',
    'checklist.intro': 'Meine Checkliste: was ich beherrsche, was ich auffrische und was als Nächstes kommt.',
    'legend.checked': 'Gute Kenntnisse',
    'legend.recurrent': 'Früher gelernt, Auffrischung fällig',
    'legend.pending': 'Steht auf meiner Liste',
    'atc.title': 'Kontakt',
    'atc.intro': 'Request clearance – ich antworte auf dieser Frequenz.',
    'atc.name': 'Name',
    'atc.email': 'E-Mail',
    'atc.message': 'Nachricht',
    'atc.privacy': 'Deine Angaben verwende ich ausschließlich, um deine Nachricht zu beantworten.',
    'atc.sent': 'Clearance received. Standby for reply. ✈ Danke für deine Nachricht!',
    'atc.error': 'Say again? Die Nachricht konnte nicht gesendet werden. Bitte versuche es später noch einmal.',
    'atc.direct': 'Direkter Kontakt',
    'privacy.title': 'Datenschutzerklärung',
    'footer.privacy': 'Datenschutz',
    'project.top': '↑ Nach oben',
    'home.ilsButton': '✈ Fliege ein ILS-Anflug',
    'nav.ils': 'Spiel',
    'ils.intro': 'Wähle dein Level und fliege dann mit den Pfeiltasten zur Nadel hin.',
    'ils.inProgress': 'Anflug ({level}) läuft – benutze die Pfeiltasten & fliege zu den Nadeln hin!',
    'ils.landed': 'Gelandet! {score} % auf Profil ({level}).',
    'ils.goAroundDeflection': 'Durchstarten! Vollausschlag nach {seconds} Sekunden ({level}).',
    'ils.goAroundScore': 'Durchstarten! Nur {score} % auf Profil ({level}).',
    'ils.beginner': 'Anfänger',
    'ils.intermediate': 'Fortgeschritten',
    'ils.professional': 'Profi',
    'ils.controls': 'Steuerung',
    'ils.flyUp': 'Nach oben fliegen',
    'ils.flyLeft': 'Nach links fliegen',
    'ils.flyRight': 'Nach rechts fliegen',
    'ils.flyDown': 'Nach unten fliegen',
    'snake.hintTitle': 'Psst… es gibt auch eine geheime Originalversion dieses Spiels.',
    'snake.hintQuestion': 'Auf welchem Gerät hat Anja angefangen zu programmieren?',
    'snake.hintTerminal': 'Tippe die Antwort in das Terminal auf der Startseite.',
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
    'checklist.title': 'Skills',
    'checklist.intro': 'My checklist: what I master, what needs a refresher and what comes next.',
    'legend.checked': 'Good knowledge',
    'legend.recurrent': 'Learned before, refresher due',
    'legend.pending': 'On my to-do list',
    'atc.title': 'Contact',
    'atc.intro': 'Request clearance – I will respond on this frequency.',
    'atc.name': 'Name',
    'atc.email': 'Email',
    'atc.message': 'Message',
    'atc.privacy': 'I only use your details to reply to your message.',
    'atc.sent': 'Clearance received. Standby for reply. ✈ Thank you for your message!',
    'atc.error': 'Say again? Your message could not be sent. Please try again later.',
    'atc.direct': 'Direct contact',
    'privacy.title': 'Privacy policy',
    'footer.privacy': 'Privacy',
    'project.top': '↑ Back to top',
    'home.ilsButton': '✈ Fly an ILS Approach',
    'nav.ils': 'Game',
    'ils.intro': 'Choose your level, then fly towards the needles with the arrow keys.',
    'ils.inProgress': '{level} approach in progress – use arrow keys fly towards the needles!',
    'ils.landed': 'Landed! {score}% on profile ({level}).',
    'ils.goAroundDeflection': 'Go-around! Full deflection after {seconds} seconds ({level}).',
    'ils.goAroundScore': 'Go-around! Only {score}% on profile ({level}).',
    'ils.beginner': 'Beginner',
    'ils.intermediate': 'Intermediate',
    'ils.professional': 'Professional',
    'ils.controls': 'Flight controls',
    'ils.flyUp': 'Fly up',
    'ils.flyLeft': 'Fly left',
    'ils.flyRight': 'Fly right',
    'ils.flyDown': 'Fly down',
    'snake.hintTitle': 'Psst… there is also a secret original version of this game.',
    'snake.hintQuestion': 'On which machine did Anja start programming?',
    'snake.hintTerminal': 'Type the answer into the terminal on the homepage.',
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
    'checklist.title': 'Vaardigheden',
    'checklist.intro': 'Mijn checklist: wat ik beheers, wat een opfrisser nodig heeft en wat er nog komt.',
    'legend.checked': 'Goede kennis',
    'legend.recurrent': 'Ooit geleerd, opfrissen nodig',
    'legend.pending': 'Staat op mijn lijst',
    'atc.title': 'Contact',
    'atc.intro': 'Request clearance – ik antwoord op deze frequentie.',
    'atc.name': 'Naam',
    'atc.email': 'E-mailadres',
    'atc.message': 'Bericht',
    'atc.privacy': 'Je gegevens gebruik ik alleen om je bericht te beantwoorden.',
    'atc.sent': 'Clearance received. Standby for reply. ✈ Bedankt voor je bericht!',
    'atc.error': 'Say again? Je bericht kon niet worden verstuurd. Probeer het later nog eens.',
    'atc.direct': 'Direct contact',
    'privacy.title': 'Privacyverklaring',
    'footer.privacy': 'Privacy',
    'project.top': '↑ Naar boven',
    'home.ilsButton': '✈ Vlieg een ILS',
    'nav.ils': 'Spel',
    'ils.intro': 'Kies je niveau en vlieg dan met de pijltjestoetsen naar de naald toe.',
    'ils.inProgress': 'Nadering ({level}) bezig – gebruik de pijltoetsen! Hou de naalden in het midden!',
    'ils.landed': 'Geland! {score}% op profiel ({level}).',
    'ils.goAroundDeflection': 'Doorstarten! Volle uitslag na {seconds} seconden ({level}).',
    'ils.goAroundScore': 'Doorstarten! Maar {score}% op profiel ({level}).',
    'ils.beginner': 'Beginner',
    'ils.intermediate': 'Gevorderd',
    'ils.professional': 'Professional',
    'ils.controls': 'Besturing',
    'ils.flyUp': 'Omhoog vliegen',
    'ils.flyLeft': 'Naar links vliegen',
    'ils.flyRight': 'Naar rechts vliegen',
    'ils.flyDown': 'Omlaag vliegen',
    'snake.hintTitle': 'Psst… er bestaat ook een geheime, originele versie van dit spel.',
    'snake.hintQuestion': 'Op welk apparaat begon Anja met programmeren?',
    'snake.hintTerminal': 'Typ het antwoord in de terminal op de homepage.',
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