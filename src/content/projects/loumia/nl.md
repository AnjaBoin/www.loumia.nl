## Over dit project

Voor mijn stage heb ik in overleg gekozen om HTML en CSS te leren. Ik besloot dat in mijn eigen website te verwerken, en heb die vanaf scratch helemaal zelf opgebouwd.

Het idee: mijn vliegerscarrière verbinden met mijn IT-carrière, want die combinatie is uniek. Zo kwam ik al snel uit bij een layout in de kleuren van een cockpit, en bij menu's met de woorden uit de luchtvaart.

Het vliegtuigje is een bijzondere versie van de Canadair Regional Jet waarop ik mijn carrière begon: de *Little Europe*, met de registratie D-ACJH, de "Juliet Hotel". Het was altijd een feest om met dit toestel te vliegen. Passagiers maakten er steevast leuke opmerkingen over, en in mijn eerste jaren bracht het me door heel Europa.

<video src="/images/projects/loumia/takeoff.mp4" controls muted></video>

## Functies

- **Drie talen:** Duits, Engels en Nederlands. Wissel je van taal, dan blijf je op dezelfde pagina.
- **Een geanimeerd vliegtuig:** klik erop en het rolt over de baan, stijgt op en vliegt weg, terwijl de baan eronder doorschuift.
- **Een terminal** op de homepage, met commando's als `help`, `preflight` en `takeoff`, eerdere commando's terug te halen met de pijltjestoetsen, en een paar verborgen easter eggs. Wie `loop` typt, ziet het vliegtuig een looping draaien.
- **Een interactieve vliegroute als cv:** elke fase van mijn loopbaan is een waypoint op de route.
- **Een logboek met projecten** en een **checklist met vaardigheden**, die automatisch worden opgebouwd uit databestanden.
- **Een contactformulier** met PHP, met een verborgen veld tegen spam.
- **Een rustige variant** voor bezoekers die in hun instellingen minder beweging hebben gekozen.

## Screenshots

![De homepage met het vliegtuig op de baan](/images/projects/loumia/home.png)
*De homepage: het vliegtuig staat klaar op de baan.*

![De vliegroute op de pagina Preflight](/images/projects/loumia/preflight.png)
*Preflight: mijn loopbaan als vliegroute. Elk waypoint opent een stukje van mijn verhaal.*

![De terminal met een paar commando's](/images/projects/loumia/terminal.png)
*De terminal: navigeren met commando's, en op zoek naar easter eggs.*

![Het logboek met projecten](/images/projects/loumia/logbook.png)
*Het logboek: elk project is een vlucht.*

## Ontwerpkeuzes

- **Kleuren met betekenis.** De kleuren volgen de logica van de displays in een Airbus-cockpit: cyaan is wat je kunt kiezen, groen is wat actief is, amber is een accent, en magenta is wat geselecteerd is.
- **Luchtvaarttermen met gewone woorden.** Het menu gebruikt woorden uit de luchtvaart, zoals *Preflight*, *Logbook*, *Checklist* en *ATC*, met de gewone betekenis eronder. Zo heeft de site karakter, en vindt toch iedereen de weg.
- **Rustig en donker.** Een donkere achtergrond met een subtiel raster, zoals een navigatiedisplay, en een monospace-lettertype voor koppen en de terminal.
- **Toegankelijk.** Alles is met het toetsenbord te bedienen, knoppen en menu's hebben `aria`-attributen voor screenreaders, en wie minder beweging wil, krijgt een rustige variant.

## Opbouw

De website is gebouwd met **Astro** en wordt als statische website gepubliceerd.

- **Componenten:** vaste onderdelen zoals de header, de footer, het vliegtuig en de terminal zijn losse componenten, die ik op elke pagina kan gebruiken.
- **Databestanden:** de vliegroute, de projecten en de vaardigheden staan in aparte bestanden. Een nieuw project of waypoint toevoegen is één blok erbij.
- **Teksten per taal:** de korte teksten staan in één vertaalbestand, de lange teksten in Markdown, per taal.
- **Contactformulier:** een PHP-script verstuurt de berichten via de mailserver van de hosting.

**Een stukje techniek: de looping**

Het vliegtuig bestaat uit drie lagen die elk één beweging doen: de buitenste verplaatst het toestel, de middelste kantelt de neus, en de binnenste draait de looping. De looping draait niet om het midden van het vliegtuig, maar om een punt erboven. Daardoor vliegt het vliegtuig een echte lus in plaats van om zijn eigen as te draaien.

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

## Wat ik heb geleerd

Ik heb geleerd om een website in drie talen vanaf het begin op te bouwen, en daar vooraf goed over na te denken. Het idee was om de vaste onderdelen, zoals de header en de footer, één keer te maken, en de vertalingen in één centraal bestand te zetten. De pagina's zelf zijn opgebouwd uit componenten met een vaste opmaak. Per taal verschillen alleen de teksten: de korte teksten staan in een vertaalbestand, de lange in Markdown. Een wijziging in de opmaak hoef ik zo maar op één plek te doen.

Ik heb geleerd na te denken over hoe ik de website wilde opbouwen, en hoe ik de luchtvaart kon verbinden met de website en met IT.

En ik heb vrij geavanceerde technieken geleerd, zoals het rollende vliegtuig, de looping en een werkende terminal op de homepage.

Daarnaast heb ik veel geleerd over debuggen: foutmeldingen lezen, en stap voor stap uitzoeken waar het misgaat, zoals een verkeerd relatief pad (`../`) of een ontbrekende afsluitende tag.

Ook het publiceren was nieuw voor me. Ik heb gemerkt dat een website die lokaal werkt, na het bouwen soms net anders reageert. Daarom test ik nu eerst de gebouwde versie, voordat ik hem via SFTP online zet.

En ik heb geleerd hoe belangrijk toegankelijkheid is. Na een tip van een klasgenoot, bij wie het vliegtuig niet reageerde, heb ik een rustige variant gebouwd voor bezoekers die in hun instellingen minder beweging hebben gekozen.

## Volgende stappen

- Een beveiligde verbinding (HTTPS)
- Automatisch publiceren: bij elke wijziging op GitHub wordt de website vanzelf bijgewerkt
- Een live demo van mijn Game of Life in de browser
- Een ILS-game: houd het vliegtuig op het glijpad
