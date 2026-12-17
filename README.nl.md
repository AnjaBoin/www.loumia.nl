# loumia.nl ✈️

**From cockpit to code.**

[English](README.md) · [Deutsch](README.de.md) · **Nederlands**

Live: [www.loumia.nl](https://www.loumia.nl)

---

## Over het project

Dit is de broncode van mijn portfoliowebsite. Na meer dan twintig jaar als verkeersvlieger, laatst als gezagvoerder, laat ik mij omscholen tot softwareontwikkelaar (Fachinformatikerin für Anwendungsentwicklung). Deze website is tegelijk mijn portfolio en een van mijn projecten: ik heb hem zelf ontworpen en gebouwd.

Het ontwerp is geïnspireerd op de cockpit. De kleuren volgen de logica van de displays in een Airbus-cockpit: cyaan voor wat je kunt kiezen, groen voor wat actief is, amber voor accenten en magenta voor nadruk.

## Functies

- **Interactief vliegtuig:** klik op het vliegtuig en het taxiet over de baan, stijgt op en vliegt weg. Met het terminalcommando `loop` maakt het er ook nog een looping bij. Gebouwd met CSS-animaties in drie geneste lagen (positie, stand van de neus en looping).
- **Interactieve terminal:** een terminal in luchtvaartstijl, met commando's als `help`, `whoami`, `preflight`, `logbook`, `takeoff` en `loop`, en een geschiedenis van eerdere commando's via de pijltjestoetsen.
- **Pagina's met dubbele termen:** luchtvaarttermen met een gewone vertaling ernaast:
  - *Preflight / About me:* mijn loopbaan als interactieve vliegroute
  - *Logbook / Projects:* mijn projecten als regels in een vliegerslogboek, elk met een eigen detailpagina
  - *Checklist / Skills:* mijn vaardigheden met een status, zoals in een echte checklist
  - *ATC / Contact:* een contactformulier
- **Minispellen:**
  - *ILS-nadering:* vlieg een instrumentnadering en houd beide naalden in het midden. Een idee van mijn zoon.
  - *Snake:* een remake van een van mijn allereerste spellen, dat ik ooit op een Atari schreef, nu in JavaScript op een canvas.
- **Easter eggs:** op deze website zijn een paar verrassingen verstopt. Hoe je ze vindt, blijft een geheim. 😉
- **Drie talen:** Duits (standaard), Engels en Nederlands, met de ingebouwde i18n-routering van Astro.
- **Toegankelijkheid:** te bedienen met het toetsenbord, semantische HTML en ondersteuning voor `prefers-reduced-motion`.

## Techniek

- [Astro](https://astro.build)
- TypeScript, HTML en CSS (custom properties, keyframe-animaties)
- Canvas-API en SVG voor de spellen, instrumenten en illustraties
- PHP met [PHPMailer](https://github.com/PHPMailer/PHPMailer) voor het contactformulier en controles op de server
- Lettertypen via Fontsource, op de eigen server (Inter, JetBrains Mono)

## Lokaal starten

```bash
npm install
npm run dev
```

De website draait dan op `http://localhost:4321`.

Let op: de ontwikkelserver voert geen PHP uit. Het contactformulier en alles wat de server nodig heeft, werken alleen op de live website.

De productieversie bouwen:

```bash
npm run build
```

## Publiceren

De website wordt gehost als statische bestanden. Na `npm run build` gaat de inhoud van `dist/` naar de webmap op de server.

Een paar bestanden horen bewust niet bij deze repository. Ze staan alleen op de server, in een privémap naast de webmap, buiten bereik van het internet:

- de mailinstellingen voor het contactformulier
- PHPMailer
- de gegevens op de server voor de verstopte verrassingen

## Gepland

- [ ] Automatisch publiceren met GitHub Actions
- [ ] Meer projecten in het logboek

## Auteur

Anja Boin · [www.loumia.nl](https://www.loumia.nl) · [www.anjaboin.com](https://www.anjaboin.com)
