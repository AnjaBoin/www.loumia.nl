## Über dieses Projekt

Als Kind habe ich auf einem Atari programmiert, mit einem kleinen Kassettenrekorder, um meinen Code zu speichern. Eines meiner ersten Spiele war eine Raupe, die Körner fraß und mit jedem Bissen länger wurde. Das hier ist mein Remake, rund vierzig Jahre später: in JavaScript, im Browser und im Stil dieser Website. Aus den Körnern sind natürlich kleine Flugzeuge geworden. Schließlich stehe ich jetzt am Boden. Also weg damit.

Klicke auf das Spielfeld, um zu beginnen. Gesteuert wird mit den Pfeiltasten oder W A S D. Auf dem Smartphone oder Tablet erscheinen Schaltflächen.

## Wie es funktioniert

- **Ein Raster aus 20 × 20 Feldern**, gezeichnet auf einem `<canvas>`.
- **Die Schlange ist eine Liste von Feldern.** Bei jedem Schritt kommt ein neuer Kopf dazu, und der Schwanz verschwindet. Frisst sie ein Flugzeug, bleibt der Schwanz stehen, und sie wächst.
- **Eine Game Loop** bewegt die Schlange alle 150 Millisekunden einen Schritt weiter.
- **Kollisionen:** Gegen den Rand oder gegen sich selbst ist das Spiel vorbei.
- **Dein Rekord** wird in deinem eigenen Browser gespeichert.

## Was ich gelernt habe

Zeichnen auf einem Canvas, eine Game Loop starten und stoppen und ein Spiel in Zustände aufteilen: Startbildschirm, Spielen und Game Over. Und ein schönes Detail: Die Schlange darf auf das Feld, auf dem ihr Schwanz noch liegt, weil er im selben Schritt weiterrückt.