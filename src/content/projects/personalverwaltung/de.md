## Was es macht

Eine Java-Anwendung, mit der ein Personalbestand angelegt und gepflegt wird. Mitarbeitende können hinzugefügt, angezeigt, geändert und gelöscht werden. Die Daten werden in einer SQLite-Datenbank gespeichert.

<video src="/images/projects/personalverwaltung/demo.mp4" controls muted></video>

## Funktionen

- Mitarbeitende hinzufügen
- Mitarbeitende ändern
- Mitarbeitende löschen
- Anwesenheit erfassen: Mit einem Klick wird eine Person auf anwesend (grün) oder abwesend (rot) gesetzt
- Speichern der Daten in einer SQLite-Datenbank
- Fehlerbehandlung, zum Beispiel beim Löschen einer Person, die nicht in der Datenbank steht

## Screenshots

![Das Formular der Personalverwaltung](/images/projects/personalverwaltung/form.png)
*Das Formular zum Erfassen und Bearbeiten von Mitarbeitenden.*

<div class="image-pair">
  <img src="/images/projects/personalverwaltung/status-1.png" alt="Person mit Status abwesend, in Rot" />
  <img src="/images/projects/personalverwaltung/status-2.png" alt="Dieselbe Person nach einem Klick: anwesend, in Grün" />
</div>

*Anwesenheit: Grün ist anwesend, Rot ist abwesend. Ein Klick ändert den Status, und die Farbe passt sich sofort an.*

<div class="image-pair">
  <img src="/images/projects/personalverwaltung/error-1.png" alt="Auswahl zum Löschen einer Person" />
  <img src="/images/projects/personalverwaltung/error-2.png" alt="Fehlermeldung: Die Person steht nicht in der Datenbank" />
</div>

*Soll eine Person gelöscht werden, die nicht in der Datenbank steht, fängt das Programm den Fehler sauber mit einer verständlichen Meldung ab.*

## Aufbau

Der Code ist in drei Schichten aufgeteilt, die jeweils eine eigene Aufgabe haben:

**Oberfläche läuft über Java Swing**
- `Ausgabe`: das Hauptfenster mit der Tabelle und den Schaltflächen. Jede Zeile bekommt eine Farbe: Grün für anwesend, Rot für abwesend.
- `MitarbeiterTableModel`: verbindet die Tabelle mit den Daten. Ein Klick auf das Häkchen bei *Status* speichert die Änderung sofort, und die Zeile wechselt direkt die Farbe.
- `MitarbeiterFormular`: das Formular für neue Mitarbeitende. Es wird automatisch aus der Liste der Felder aufgebaut, mit Textfeldern, einem Häkchen für den Status und einem Auswahlmenü für die Abteilung.
- `Eingabe`: die Dialoge zum Hinzufügen, Ändern und Löschen, mit Bestätigungen und Fehlermeldungen.

**Logik**
- `Verwaltung`: verwaltet die Liste der Mitarbeitenden, sucht Personen anhand ihrer ID und vergibt neue IDs.

**Daten**
- `Speicher`: die Verbindung zur SQLite-Datenbank über JDBC. Legt beim ersten Start die Tabelle selbst an.
- `Mitarbeiter`: eine Person, plus die zentrale Liste der Felder, aus der Formular, Tabelle und SQL-Abfragen aufgebaut werden.
- `Abteilung`: die Liste der Abteilungen für das Auswahlmenü.

**Datenbank**

Eine Tabelle, `personalverwaltung`, mit einer `Id` als Primärschlüssel und den Spalten Nachname, Vorname, Adresse, Hausnummer, Plz, Wohnort, Telefon, Geburtsdatum, Status und Abteilung.

**Ein Stück Code: sicheres Ändern**

Beim Ändern wird der Spaltenname zuerst mit den bekannten Feldern abgeglichen. Erst danach wird er in der Abfrage verwendet, und die Werte laufen über ein `PreparedStatement`. So ist die Datenbank vor SQL-Injection geschützt.

```java
public boolean aendern(Mitarbeiter m, String feld, String wert) throws SQLException {
    // Check ob die Spaltenname vorkommt in der Datenbank
    boolean gefunden = false;
    for (String spalte : Mitarbeiter.FELDER_SQL) {
        if (spalte.equals(feld)) {
            gefunden = true;
            break;
        }
    }
    if (!gefunden) {
        return false;
    }

    String sqlUpdate = "UPDATE " + DATENBANK + " SET " + feld + " = ? WHERE id = ?";
    try (Connection conn = verbinden();
         PreparedStatement pstmt = conn.prepareStatement(sqlUpdate)) {
        pstmt.setString(1, wert);
        pstmt.setString(2, m.getId());
        return pstmt.executeUpdate() > 0;
    }
}
```

## Technologie

- **Java**
- **Swing** für die grafische Oberfläche
- **SQLite** als Datenbank, über **JDBC**

## Was ich gelernt habe

Am schwierigsten war es, den Code übersichtlich zu halten. Deshalb habe ich viel mit Methoden gearbeitet, die jeweils eine Aufgabe haben.

Die Verbindung zu einer Datenbank war neu für mich. Ich habe zum ersten Mal selbst erarbeitet, wie das in Java funktioniert, und dafür die Methode `verbinden()` geschrieben.

Um den Überblick zu behalten, steht alles, was man später vielleicht anpassen möchte, oben im Code in Konstanten, zum Beispiel die SQL-Abfragen. Muss etwas geändert werden, geschieht das an einer Stelle, ohne den ganzen Code durchsuchen zu müssen.

## Nächste Schritte

- Eingabevalidierung
- Bessere Gestaltung: ein größeres Formular und das Programm im Vollbild
- Eine Suchfunktion, um Mitarbeitende schnell zu finden