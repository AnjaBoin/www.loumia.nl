## Über dieses Projekt

Für mein Praktikum habe ich in Absprache entschieden, HTML und CSS zu lernen. Ich habe beschlossen, das in meiner eigenen Website umzusetzen, und sie von Grund auf komplett selbst aufgebaut.

Die Idee: meine Laufbahn als Pilotin mit meiner IT-Laufbahn zu verbinden, denn diese Kombination ist einzigartig. So landete ich schnell bei einem Layout in den Farben eines Cockpits und bei Menüs mit Begriffen aus der Luftfahrt.

Das kleine Flugzeug ist eine besondere Version des Canadair Regional Jet, auf dem ich meine Laufbahn begonnen habe: die *Little Europe* mit dem Kennzeichen D-ACJH, die „Juliet Hotel". Es war immer ein Fest, dieses Flugzeug zu fliegen. Die Passagiere hatten jedes Mal nette Kommentare dazu, und in meinen ersten Jahren brachte es mich durch ganz Europa.

<video src="/images/projects/loumia/takeoff.mp4" controls muted></video>

## Funktionen

- **Drei Sprachen:** Deutsch, Englisch und Niederländisch. Beim Wechsel der Sprache bleibt man auf derselben Seite.
- **Ein animiertes Flugzeug:** Ein Klick, und es rollt über die Startbahn, hebt ab und fliegt davon, während die Bahn darunter vorbeizieht.
- **Ein Terminal** auf der Startseite, mit Befehlen wie `help`, `preflight` und `takeoff`, einem Verlauf über die Pfeiltasten und ein paar versteckten Easter Eggs. Wer `loop` eingibt, sieht das Flugzeug einen Looping fliegen.
- **Eine interaktive Flugroute als Lebenslauf:** Jede Phase meiner Laufbahn ist ein Wegpunkt auf der Route.
- **Ein Logbuch mit Projekten** und eine **Checkliste mit Fähigkeiten**, die automatisch aus Datendateien aufgebaut werden.
- **Ein Kontaktformular** mit PHP und einem versteckten Feld gegen Spam.
- **Eine ruhige Variante** für Besucherinnen und Besucher, die in ihren Einstellungen weniger Bewegung gewählt haben.

## Screenshots

![Die Startseite mit dem Flugzeug auf der Startbahn](/images/projects/loumia/home.png)
*Die Startseite: Das Flugzeug steht bereit auf der Startbahn.*

![Die Flugroute auf der Seite Preflight](/images/projects/loumia/preflight.png)
*Preflight: meine Laufbahn als Flugroute. Jeder Wegpunkt öffnet ein Stück meiner Geschichte.*

![Das Terminal mit einigen Befehlen](/images/projects/loumia/terminal.png)
*Das Terminal: Navigation per Befehl und die Suche nach Easter Eggs.*

![Das Logbuch mit Projekten](/images/projects/loumia/logbook.png)
*Das Logbuch: Jedes Projekt ist ein Flug.*

## Designentscheidungen

- **Farben mit Bedeutung.** Die Farben folgen der Logik der Displays im Airbus-Cockpit: Cyan ist auswählbar, Grün ist aktiv, Amber ist ein Akzent und Magenta ist ausgewählt.
- **Luftfahrtbegriffe mit Alltagswörtern.** Das Menü verwendet Begriffe aus der Luftfahrt wie *Preflight*, *Logbook*, *Checklist* und *ATC*, mit der alltäglichen Bedeutung darunter. So hat die Website Charakter, und trotzdem findet sich jeder zurecht.
- **Ruhig und dunkel.** Ein dunkler Hintergrund mit einem dezenten Raster wie auf einem Navigationsdisplay, und eine Monospace-Schrift für Überschriften und das Terminal.
- **Barrierefrei.** Alles ist per Tastatur bedienbar, Schaltflächen und Menüs haben `aria`-Attribute für Screenreader, und wer weniger Bewegung möchte, bekommt eine ruhige Variante.

## Aufbau

Die Website ist mit **Astro** gebaut und wird als statische Website veröffentlicht.

- **Komponenten:** Feste Bestandteile wie Header, Footer, das Flugzeug und das Terminal sind eigene Komponenten, die ich auf jeder Seite verwenden kann.
- **Datendateien:** Die Flugroute, die Projekte und die Fähigkeiten stehen in eigenen Dateien. Ein neues Projekt oder einen neuen Wegpunkt hinzuzufügen, ist ein zusätzlicher Block.
- **Texte pro Sprache:** Die kurzen Texte stehen in einer Übersetzungsdatei, die langen Texte pro Sprache in Markdown.
- **Kontaktformular:** Ein PHP-Skript versendet die Nachrichten über den Mailserver des Hostings.

**Ein Stück Technik: der Looping**

Das Flugzeug besteht aus drei Ebenen, die jeweils eine Bewegung ausführen: Die äußere bewegt das Flugzeug, die mittlere hebt die Nase, und die innere fliegt den Looping. Der Looping dreht sich nicht um die Mitte des Flugzeugs, sondern um einen Punkt darüber. Dadurch fliegt das Flugzeug eine echte Schleife, statt sich um die eigene Achse zu drehen.

```html
<span class="flight">
  <span class="pitch">
    <img class="loop" src="/images/aircraft.png" alt="" />
  </span>
</span>
```

```css
.loop {
  /* Pivot point above the aircraft: this turns a spin into a loop */
  transform-origin: 50% -100%;
}
```

## Was ich gelernt habe

Ich habe gelernt, eine dreisprachige Website von Anfang an aufzubauen und vorher gut darüber nachzudenken. Die Idee war, die festen Bestandteile wie Header und Footer nur einmal zu erstellen und die Übersetzungen in einer zentralen Datei zu sammeln. Die Seiten selbst bestehen aus Komponenten mit einem festen Layout. Pro Sprache unterscheiden sich nur die Texte: Die kurzen Texte stehen in einer Übersetzungsdatei, die langen in Markdown. Eine Änderung am Layout muss ich so nur an einer Stelle vornehmen.

Ich habe gelernt, darüber nachzudenken, wie ich die Website aufbauen möchte und wie ich die Luftfahrt mit der Website und mit IT verbinden kann.

Und ich habe recht fortgeschrittene Techniken gelernt, wie das rollende Flugzeug, den Looping und ein funktionierendes Terminal auf der Startseite.

Außerdem habe ich viel über Debugging gelernt: Fehlermeldungen lesen und Schritt für Schritt herausfinden, wo das Problem liegt, etwa bei einem falschen relativen Pfad (`../`) oder einem fehlenden schließenden Tag.

Auch das Veröffentlichen war neu für mich. Ich habe gemerkt, dass eine Website, die lokal funktioniert, nach dem Build manchmal etwas anders reagiert. Deshalb teste ich jetzt zuerst die gebaute Version, bevor ich sie per SFTP online stelle.

Und ich habe gelernt, wie wichtig Barrierefreiheit ist. Nach einem Hinweis eines Mitschülers, bei dem das Flugzeug nicht reagierte, habe ich eine ruhige Variante für Besucherinnen und Besucher gebaut, die in ihren Einstellungen weniger Bewegung gewählt haben.

## Nächste Schritte

- Eine verschlüsselte Verbindung (HTTPS)
- Automatisches Veröffentlichen: Bei jeder Änderung auf GitHub wird die Website von selbst aktualisiert
- Eine Live-Demo meines Game of Life im Browser
- Ein ILS-Spiel: Halte das Flugzeug auf dem Gleitpfad
