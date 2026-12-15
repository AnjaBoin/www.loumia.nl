## Over dit project

Als kind programmeerde ik op een Atari, met een cassetterecordertje om mijn code op te slaan. Een van mijn eerste spellen was een rups die korrels opat en bij elke hap langer werd. Dit is mijn remake, zo'n veertig jaar later: in JavaScript, in de browser, en in de stijl van deze website. De korrels zijn uiteraard vliegtuigjes geworden. Per slot van rekening sta ik nu aan de grond. Dus weg ermee.

Klik op het speelveld om te beginnen. Sturen doe je met de pijltjestoetsen of W A S D. Op een telefoon of tablet verschijnen er knoppen.

## Hoe het werkt

- **Een raster van 20 × 20 vakjes**, getekend op een `<canvas>`.
- **De slang is een lijst met vakjes.** Bij elke stap komt er een nieuwe kop bij en verdwijnt de staart. Eet hij een vliegtuigje, dan blijft de staart staan, en groeit hij.
- **Een game loop** zet de slang elke 150 milliseconden een stap verder.
- **Botsingen:** tegen de rand of tegen zichzelf is het game over.
- **Je record** wordt bewaard in je eigen browser.

## Wat ik heb geleerd

Tekenen op een canvas, een game loop opzetten en stoppen, en een spel opdelen in toestanden: het startscherm, spelen en game over. En een mooi detail: de slang mag op het vakje komen waar zijn staart nog ligt, omdat die in dezelfde stap wegschuift.