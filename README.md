# loumia.nl ✈️

**From cockpit to code.**

**English** · [Deutsch](README.de.md) · [Nederlands](README.nl.md)

Live: [www.loumia.nl](https://www.loumia.nl)

---

## About

This is the source code of my portfolio website. After more than twenty years as an airline pilot, most recently as a captain, I am retraining as a software developer (Fachinformatikerin für Anwendungsentwicklung). This website is both my portfolio and one of my projects: I designed and built it myself.

The design is inspired by the cockpit. The colours follow the logic of Airbus cockpit displays: cyan for what you can select, green for what is active, amber for accents and magenta for highlights.

## Features

- **Interactive aircraft:** click the aircraft and it rolls down the runway, takes off and departs. The terminal command `loop` adds a loop. Built with CSS animations in three nested layers (position, pitch and loop).
- **Interactive terminal:** a terminal in aviation style, with commands such as `help`, `whoami`, `preflight`, `logbook`, `takeoff` and `loop`, plus command history with the arrow keys.
- **Pages with dual terms:** aviation terms with plain equivalents:
  - *Preflight / About me:* my career as an interactive flight route
  - *Logbook / Projects:* my projects as entries in a pilot's logbook, each with its own detail page
  - *Checklist / Skills:* my skills with a status, like a real checklist
  - *ATC / Contact:* a contact form
- **Mini games:**
  - *ILS approach:* fly an instrument approach and keep both needles centred. An idea of my son.
  - *Snake:* a remake of one of my very first games, which I once wrote on an Atari, now in JavaScript on a canvas.
- **Easter eggs:** there are a few hidden surprises on this website. How to find them stays a secret. 😉
- **Three languages:** German (default), English and Dutch, with Astro's built-in i18n routing.
- **Accessibility:** keyboard-friendly controls, semantic HTML and support for `prefers-reduced-motion`.

## Tech stack

- [Astro](https://astro.build)
- TypeScript, HTML and CSS (custom properties, keyframe animations)
- Canvas API and SVG for the games, instruments and illustrations
- PHP with [PHPMailer](https://github.com/PHPMailer/PHPMailer) for the contact form and server-side checks
- Self-hosted fonts via Fontsource (Inter, JetBrains Mono)

## Getting started

```bash
npm install
npm run dev
```

The site then runs at `http://localhost:4321`.

Note: the development server does not run PHP. The contact form and everything that needs the server only work on the live website.

To build the production version:

```bash
npm run build
```

## Deployment

The site is hosted as static files. After `npm run build`, the contents of `dist/` are uploaded to the web folder on the server.

Some files are deliberately not part of this repository. They live on the server only, in a private folder next to the web folder, out of reach of the internet:

- the mail settings for the contact form
- PHPMailer
- the server-side data for the hidden surprises

## Roadmap

- [ ] Automatic deployment with GitHub Actions
- [ ] More projects in the logbook

## Author

Anja Boin · [www.loumia.nl](https://www.loumia.nl) · [www.anjaboin.com](https://www.anjaboin.com)
