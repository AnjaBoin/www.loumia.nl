## Über dieses Projekt

Game of Life war mein zweites Projekt im Praktikum bei BSG, direkt im Anschluss an die Personalverwaltung. Es war eine feste Aufgabe im Praktikum. Ehrlich gesagt hatte ich großen Respekt davor. Die Aufgabe kam mir sehr abstrakt vor: Ich verstand nicht richtig, was gemeint war, und sah auch nicht gleich den Sinn darin. Bis ich angefangen habe. Ab dem Moment, in dem die ersten Zellen über den Bildschirm wanderten, hat es mich gepackt.

Das Game of Life wurde 1970 vom Mathematiker John Conway erfunden. Es ist kein Spiel, bei dem man gewinnt. Es ist ein Spielfeld aus Zellen, die nach ein paar einfachen Regeln leben oder sterben. Und aus diesen einfachen Regeln entstehen erstaunlich lebendige Muster.

## Die Regeln

Jede Zelle schaut auf ihre acht Nachbarn:

- Eine lebende Zelle mit **zwei oder drei** lebenden Nachbarn bleibt am Leben.
- Eine leere Zelle mit **genau drei** lebenden Nachbarn wird lebendig.
- Alle anderen Zellen sterben oder bleiben leer.

## Die Java-Version

Im Praktikum habe ich das Spiel in Java gebaut, mit einem Swing-Fenster. Das Fenster öffnet sich maximiert und passt sich an die Größe des Bildschirms an. Unten befindet sich ein Bedienfeld, mit dem man unter anderem Folgendes einstellen kann:

- die **Verzögerung** zwischen zwei Generationen,
- die **Zellgröße**,
- die **Dichte**, mit der das Feld zufällig gefüllt wird,
- die **Kategorie** der Muster und das **Muster** selbst.

Die Muster habe ich in einer Enum-Klasse gespeichert, jeweils als Array. Mit den Schaltflächen kann man das Feld zufällig füllen, alle Muster auf einmal zeigen oder ein zufälliges Muster an einer zufälligen Stelle erscheinen lassen. Und man kann mit der Maus zeichnen: Man wählt ein Muster, und ein Klick setzt genau dieses Muster auf das Feld.

## Die Live-Demo

Java läuft nicht im Browser. Deshalb habe ich das Spiel für diese Website nach JavaScript übersetzt. Oben auf dieser Seite können Sie es direkt ausprobieren: Zellen zeichnen, ein Muster wählen, das Tempo einstellen, und auf Start drücken. Beim Öffnen steht die Gosper Glider Gun bereit, ein berühmtes Muster, das endlos kleine „Glider“ abfeuert.

## Wie es funktioniert

- **Zwei Spielfelder:** Alle Zellen müssen gleichzeitig wechseln. Würde ich das Feld direkt ändern, würden die ersten Zellen die Berechnung der nächsten beeinflussen. Deshalb berechne ich jede neue Generation in einem zweiten Feld, und tausche die beiden danach einfach aus.
- **Ein Feld ohne Rand:** Was rechts aus dem Feld läuft, kommt links wieder herein. So können Glider endlos weiterfliegen.
- **Eine Spur:** Zellen, die gerade gestorben sind, bleiben kurz als blasse Spur sichtbar. So sieht man die Bewegung auch im Stillstand.

## Was ich gelernt habe

Vor allem: Eine Aufgabe, die abstrakt wirkt, wird klar, sobald man anfängt. Die Bedeutung kam beim Bauen, nicht vorher.

**Am schwierigsten** fand ich die Aufteilung des Codes. Wie viele Klassen brauche ich? Wo speichere ich die Muster? Nehme ich eine Enum, oder ist das gar nicht praktisch? Darüber habe ich lange nachgedacht, bevor ich mich für eine Enum-Klasse mit den Mustern als Arrays entschieden habe.

**Am meisten Spaß** hat mir das Programmieren der Muster gemacht: sie zufällig auf dem Feld zu platzieren, und einen Code zu erfinden, der alle Muster nebeneinander setzt und dabei trotzdem innerhalb des Feldes bleibt. Auch das Zeichnen mit der Maus fand ich toll. Dafür habe ich einen MouseAdapter geschrieben: Ein Klick setzt das gewählte Muster mit seiner Mitte genau unter den Mauszeiger, und beim Ziehen wird höchstens alle 50 Millisekunden ein neues Muster gestempelt. Sonst würden bei einer einzigen Bewegung Dutzende Muster übereinander landen.

Alles war neu für mich, und genau das war das Schöne daran.
