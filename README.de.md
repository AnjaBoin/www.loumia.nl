# loumia.nl ✈️

**From cockpit to code.**

[English](README.md) · **Deutsch** · [Nederlands](README.nl.md)

Live: [www.loumia.nl](https://www.loumia.nl)

---

## Über das Projekt

Dies ist der Quellcode meiner Portfolio-Website. Nach über zwanzig Jahren als Verkehrspilotin, zuletzt als Kapitänin, schule ich zur Fachinformatikerin für Anwendungsentwicklung um. Diese Website ist zugleich mein Portfolio und eines meiner Projekte: Ich habe sie selbst entworfen und gebaut.

Das Design ist vom Cockpit inspiriert. Die Farben folgen der Logik der Airbus-Cockpitdisplays: Cyan für Auswählbares, Grün für Aktives, Amber für Akzente und Magenta für Hervorhebungen.

## Funktionen

- **Interaktives Flugzeug:** Ein Klick auf das Flugzeug, und es rollt über die Startbahn, hebt ab und fliegt davon. Mit dem Terminal-Befehl `loop` fliegt es zusätzlich einen Looping. Umgesetzt mit CSS-Animationen in drei verschachtelten Ebenen (Position, Längsneigung und Looping).
- **Interaktives Terminal:** ein Terminal im Luftfahrtstil, mit Befehlen wie `help`, `whoami`, `preflight`, `logbook`, `takeoff` und `loop`, dazu ein Befehlsverlauf über die Pfeiltasten.
- **Seiten mit doppelten Begriffen:** Begriffe aus der Luftfahrt mit verständlicher Entsprechung:
  - *Preflight / About me:* mein Werdegang als interaktive Flugroute
  - *Logbook / Projects:* meine Projekte als Einträge in einem Flugbuch, jedes mit eigener Detailseite
  - *Checklist / Skills:* meine Fähigkeiten mit Status, wie in einer echten Checkliste
  - *ATC / Contact:* ein Kontaktformular
- **Minispiele:**
  - *ILS-Anflug:* Fliege einen Instrumentenanflug und halte beide Nadeln in der Mitte. Eine Idee meines Sohnes.
  - *Snake:* ein Remake eines meiner allerersten Spiele, das ich einmal auf einem Atari geschrieben habe, jetzt in JavaScript auf einem Canvas.
- **Easter Eggs:** Auf dieser Website sind ein paar Überraschungen versteckt. Wie man sie findet, bleibt ein Geheimnis. 😉
- **Drei Sprachen:** Deutsch (Standard), Englisch und Niederländisch, mit dem eingebauten i18n-Routing von Astro.
- **Barrierefreiheit:** per Tastatur bedienbar, semantisches HTML und Unterstützung für `prefers-reduced-motion`.

## Technologien

- [Astro](https://astro.build)
- TypeScript, HTML und CSS (Custom Properties, Keyframe-Animationen)
- Canvas-API und SVG für die Spiele, Instrumente und Illustrationen
- PHP mit [PHPMailer](https://github.com/PHPMailer/PHPMailer) für das Kontaktformular und serverseitige Prüfungen
- Selbst gehostete Schriften über Fontsource (Inter, JetBrains Mono)

## Lokal starten

```bash
npm install
npm run dev
```

Die Website läuft dann unter `http://localhost:4321`.

Hinweis: Der Entwicklungsserver führt kein PHP aus. Das Kontaktformular und alles, was den Server braucht, funktionieren nur auf der Live-Website.

Produktionsversion erstellen:

```bash
npm run build
```

## Veröffentlichung

Die Website wird als statische Dateien gehostet. Nach `npm run build` wird der Inhalt von `dist/` in den Webordner auf dem Server hochgeladen.

Einige Dateien sind bewusst nicht Teil dieses Repositorys. Sie liegen nur auf dem Server, in einem privaten Ordner neben dem Webordner, außerhalb der Reichweite des Internets:

- die Mail-Einstellungen für das Kontaktformular
- PHPMailer
- die serverseitigen Daten für die versteckten Überraschungen

## Geplant

- [ ] Automatische Veröffentlichung mit GitHub Actions
- [ ] Weitere Projekte im Logbook

## Autorin

Anja Boin · [www.loumia.nl](https://www.loumia.nl) · [www.anjaboin.com](https://www.anjaboin.com)
