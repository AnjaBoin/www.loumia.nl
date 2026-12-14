## About this project

For my internship, I chose, in consultation with my supervisors, to learn HTML and CSS. I decided to put that into practice in my own website, which I built from scratch, entirely by myself.

The idea: to connect my career as a pilot with my career in IT, because that combination is unique. This quickly led to a layout in the colours of a cockpit, and menus using the language of aviation.

The little aircraft is a special version of the Canadair Regional Jet on which I started my career: the *Little Europe*, registration D-ACJH, the "Juliet Hotel". Flying this aircraft was always a treat. Passengers always had fun comments about it, and in my early years it carried me all across Europe.

<video src="/images/projects/loumia/takeoff.mp4" controls muted></video>

## Features

- **Three languages:** German, English and Dutch. When you switch language, you stay on the same page.
- **An animated aircraft:** click it and it rolls down the runway, takes off and flies away, while the runway moves underneath.
- **A terminal** on the homepage, with commands such as `help`, `preflight` and `takeoff`, command history with the arrow keys, and a few hidden easter eggs. Type `loop` and the aircraft flies a loop.
- **An interactive flight route as a CV:** each phase of my career is a waypoint on the route.
- **A logbook of projects** and a **checklist of skills**, built automatically from data files.
- **A contact form** with PHP, with a hidden field against spam.
- **A calm alternative** for visitors who have chosen reduced motion in their settings.

## Screenshots

![The homepage with the aircraft on the runway](/images/projects/loumia/home.png)
*The homepage: the aircraft is ready on the runway.*

![The flight route on the Preflight page](/images/projects/loumia/preflight.png)
*Preflight: my career as a flight route. Each waypoint opens a part of my story.*

![The terminal with a few commands](/images/projects/loumia/terminal.png)
*The terminal: navigating by command, and hunting for easter eggs.*

![The logbook of projects](/images/projects/loumia/logbook.png)
*The logbook: every project is a flight.*

## Design choices

- **Colours with meaning.** The colours follow the logic of the displays in an Airbus cockpit: cyan is selectable, green is active, amber is an accent, and magenta is selected.
- **Aviation terms with everyday words.** The menu uses aviation terms such as *Preflight*, *Logbook*, *Checklist* and *ATC*, with the everyday meaning underneath. This gives the site character, while everyone can still find their way.
- **Calm and dark.** A dark background with a subtle grid, like a navigation display, and a monospace font for headings and the terminal.
- **Accessible.** Everything can be used with the keyboard, buttons and menus have `aria` attributes for screen readers, and visitors who prefer less motion get a calm alternative.

## Structure

The website is built with **Astro** and published as a static website.

- **Components:** fixed parts such as the header, the footer, the aircraft and the terminal are separate components that I can use on every page.
- **Data files:** the flight route, the projects and the skills are kept in separate files. Adding a new project or waypoint is one extra block.
- **Texts per language:** short texts are in one translation file, long texts in Markdown, per language.
- **Contact form:** a PHP script sends the messages via the hosting's mail server.

**A piece of technology: the loop**

The aircraft consists of three layers, each doing one movement: the outer layer moves the aircraft, the middle layer raises the nose, and the inner layer flies the loop. The loop does not rotate around the centre of the aircraft, but around a point above it. That makes the aircraft fly a real loop instead of spinning around its own axis.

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

## What I learned

I learned how to build a trilingual website from the ground up, and to think it through carefully beforehand. The idea was to create the fixed parts, such as the header and footer, only once, and to keep the translations in one central file. The pages themselves are built from components with a fixed layout. Only the texts differ per language: short texts are in a translation file, long texts in Markdown. That way, a change to the layout only needs to be made in one place.

I learned to think about how I wanted to structure the website, and how to connect aviation with the website and with IT.

And I learned some fairly advanced techniques, such as the rolling aircraft, the loop and a working terminal on the homepage.

I also learned a lot about debugging: reading error messages and working out step by step where things go wrong, such as a wrong relative path (`../`) or a missing closing tag.

Publishing was new to me as well. I noticed that a website that works locally sometimes behaves slightly differently after the build. So I now test the built version first, before putting it online via SFTP.

And I learned how important accessibility is. After a tip from a classmate, for whom the aircraft did not respond, I built a calm alternative for visitors who have chosen reduced motion in their settings.

## Next steps

- A secure connection (HTTPS)
- Automatic publishing: every change on GitHub updates the website by itself
- A live demo of my Game of Life in the browser
- An ILS game: keep the aircraft on the glide path
