## Over dit project

Als kind programmeerde ik op een Atari, met een cassetterecordertje om mijn code op te slaan. Een van mijn eerste spellen was een rups die korrels opat en bij elke hap langer werd. Dit is mijn remake, zo'n veertig jaar later: in JavaScript, in de browser en in de stijl van deze website.

Een paar van de korrels zijn inmiddels wel veranderd: daartussen vind je vliegtuigjes, koffers en wolkjes. Kleine herinneringen aan een tijd die me lang heeft vergezeld. De slang mag ze gerust opeten. Ook door je verleden kun je immers nog groeien.

Klik op het speelveld om te beginnen. Sturen doe je met de pijltjestoetsen of W A S D. Op een telefoon of tablet verschijnen er knoppen.

## Hoe het werkt

- **Een raster van 20 × 20 vakjes**, getekend op een `<canvas>`.
- **De slang is een lijst met vakjes.** Bij elke stap schuift de slang één vakje op. Eet hij een korrel, dan groeit hij met één stukje. Meestal zijn de korrels blauw, maar af en toe verschijnt er ook een korrel in een andere kleur of een bijzonder symbool, zoals een vliegtuigje, een koffer of een wolkje.
- **Een game loop** zet de slang elke 150 milliseconden een stap verder.
- **Botsingen:** tegen de rand of tegen zichzelf is het game over.
- **Je record** wordt bewaard in je eigen browser.

## Wat ik heb geleerd

Tekenen op een canvas, een game loop starten en stoppen, en een spel opdelen in toestanden: het startscherm, spelen en game over. En een mooi detail: de slang mag op het vakje komen waar zijn staart nog ligt, omdat die in dezelfde stap opschuift.