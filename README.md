# loumia.nl ✈️

**From cockpit to code.**

[English](#english) · [Deutsch](#deutsch)

---

## English

### About

This is the source code of my personal portfolio website. After more than twenty years as an airline pilot, most recently as a captain, I am retraining as a software developer (Fachinformatikerin für Anwendungsentwicklung). This website is both my portfolio and one of my projects: I designed and built it myself.

The design is inspired by the cockpit. The colours follow the logic of Airbus cockpit displays: cyan for what you can select, green for what is active, and amber for accents.

### Features

- **Interactive aircraft:** click the aircraft and it rolls down the runway, takes off, flies a loop and departs. Built with CSS animations in three nested layers (position, pitch and loop).
- **Cockpit-inspired design:** dark theme with a subtle moving-map grid, made with CSS only.
- **Dual navigation terms:** aviation terms with plain equivalents, such as *Preflight / About me* and *Logbook / Projects*.
- **Accessibility:** keyboard-friendly controls, semantic HTML and support for `prefers-reduced-motion`.

### Tech stack

- [Astro](https://astro.build)
- HTML, CSS (custom properties, keyframe animations), JavaScript
- Self-hosted fonts via Fontsource (Inter, JetBrains Mono)

### Getting started

```bash
npm install
npm run dev
```

The site then runs at `http://localhost:4321`.

To build the production version:

```bash
npm run build
```

### Roadmap

- [ ] Interactive terminal (`help`, `preflight`, `logbook`, `takeoff`)
- [ ] Pages: Preflight, Logbook, Checklist, ATC
- [ ] Fully trilingual: German, English, Dutch
- [ ] Project pages with screenshots and code explanations

### Author

Anja Boin

---

## Deutsch

### Über das Projekt

Dies ist der Quellcode meiner persönlichen Portfolio-Website. Nach über zwanzig Jahren als Verkehrspilotin, zuletzt als Kapitänin, schule ich zur Fachinformatikerin für Anwendungsentwicklung um. Diese Website ist zugleich mein Portfolio und eines meiner Projekte: Ich habe sie selbst entworfen und gebaut.

Das Design ist vom Cockpit inspiriert. Die Farben folgen der Logik der Airbus-Cockpitdisplays: Cyan für Auswählbares, Grün für Aktives und Amber für Akzente.

### Funktionen

- **Interaktives Flugzeug:** Ein Klick auf das Flugzeug, und es rollt über die Startbahn, hebt ab, fliegt einen Looping und fliegt davon. Umgesetzt mit CSS-Animationen in drei verschachtelten Ebenen (Position, Längsneigung und Looping).
- **Cockpit-inspiriertes Design:** dunkles Theme mit einem dezenten Moving-Map-Raster, nur mit CSS umgesetzt.
- **Doppelte Navigationsbegriffe:** Begriffe aus der Luftfahrt mit verständlicher Entsprechung, etwa *Preflight / About me* und *Logbook / Projects*.
- **Barrierefreiheit:** per Tastatur bedienbar, semantisches HTML und Unterstützung für `prefers-reduced-motion`.

### Technologien

- [Astro](https://astro.build)
- HTML, CSS (Custom Properties, Keyframe-Animationen), JavaScript
- Selbst gehostete Schriften über Fontsource (Inter, JetBrains Mono)

### Lokal starten

```bash
npm install
npm run dev
```

Die Website läuft dann unter `http://localhost:4321`.

Produktionsversion erstellen:

```bash
npm run build
```

### Geplant

- [ ] Interaktives Terminal (`help`, `preflight`, `logbook`, `takeoff`)
- [ ] Seiten: Preflight, Logbook, Checklist, ATC
- [ ] Vollständig dreisprachig: Deutsch, Englisch, Niederländisch
- [ ] Projektseiten mit Screenshots und Code-Erklärungen

### Autorin

Anja Boin
"# www.loumia.nl" 
