## Wat het doet

Een Java-applicatie waarmee je een personeelsbestand aanmaakt en onderhoudt. Medewerkers kunnen worden toegevoegd, getoond, gewijzigd en verwijderd. De gegevens worden opgeslagen in een SQLite-database.

<video src="/images/projects/personalverwaltung/demo.mp4" controls muted></video>

## Functies

- Medewerkers toevoegen
- Medewerkers wijzigen
- Medewerkers verwijderen
- Aanwezigheid bijhouden: met één klik zet je een medewerker op aanwezig (groen) of afwezig (rood)
- Gegevens opslaan in een SQLite-database
- Foutafhandeling, bijvoorbeeld als je een medewerker wilt verwijderen die niet in de database staat

## Screenshots

![Het formulier van de personeelsadministratie](/images/projects/personalverwaltung/form.png)
*Het formulier om medewerkers in te voeren en te bewerken.*

<div class="image-pair">
  <img src="/images/projects/personalverwaltung/status-1.png" alt="Medewerker met status afwezig, in het rood" />
  <img src="/images/projects/personalverwaltung/status-2.png" alt="Dezelfde medewerker na één klik: aanwezig, in het groen" />
</div>

*Aanwezigheid: groen is aanwezig, rood is afwezig. Eén klik verandert de status, en de kleur past zich meteen aan.*

<div class="image-pair">
  <img src="/images/projects/personalverwaltung/error-1.png" alt="Keuze om een medewerker te verwijderen" />
  <img src="/images/projects/personalverwaltung/error-2.png" alt="Foutmelding: de medewerker staat niet in de database" />
</div>

*Wil je een medewerker verwijderen die niet in de database staat, dan vangt het programma de fout netjes op met een duidelijke melding.*

## Opbouw

De code is verdeeld in drie lagen, die elk een eigen taak hebben:

**Interface (Swing)**
- `Ausgabe`: het hoofdvenster met de tabel en de knoppen. Elke rij krijgt een kleur: groen voor aanwezig, rood voor afwezig.
- `MitarbeiterTableModel`: verbindt de tabel met de gegevens. Een klik op het vinkje bij *Status* slaat de wijziging direct op, en de rij verandert meteen van kleur.
- `MitarbeiterFormular`: het formulier voor een nieuwe medewerker. Het wordt automatisch opgebouwd uit de lijst met velden, met een tekstveld, een vinkje voor de status en een keuzemenu voor de afdeling.
- `Eingabe`: de dialogen voor toevoegen, wijzigen en verwijderen, met bevestigingen en foutmeldingen.

**Logica**
- `Verwaltung`: beheert de lijst met medewerkers, zoekt medewerkers op ID en geeft nieuwe medewerkers een ID.

**Gegevens**
- `Speicher`: de verbinding met de SQLite-database via JDBC. Maakt bij de eerste start zelf de tabel aan.
- `Mitarbeiter`: één medewerker, plus de centrale lijst met velden waar het formulier, de tabel en de SQL-queries uit worden opgebouwd.
- `Abteilung`: de lijst met afdelingen voor het keuzemenu.

**Database**

Eén tabel, `personalverwaltung`, met een `Id` als primaire sleutel en de kolommen Nachname, Vorname, Adresse, Hausnummer, Plz, Wohnort, Telefon, Geburtsdatum, Status en Abteilung.

**Een stukje code: veilig wijzigen**

Bij het wijzigen wordt de kolomnaam eerst gecontroleerd tegen de bekende velden. Pas daarna wordt hij in de query gebruikt, en de waarden gaan via een `PreparedStatement`. Zo is de database beschermd tegen SQL-injectie.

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
- **Swing** voor de grafische interface
- **SQLite** als database, via **JDBC**

## Wat ik heb geleerd

Het lastigste was de code overzichtelijk houden. Daarom heb ik veel met methodes gewerkt, die elk één taak hebben.

De verbinding met een database was nieuw voor me. Ik heb voor het eerst zelf uitgezocht hoe dat in Java werkt, en daarvoor de methode `verbinden()` geschreven.

Om het overzicht te bewaren, staat alles wat je later misschien wilt aanpassen bovenaan de code, in constanten, zoals de SQL-queries. Moet er iets veranderen, dan doe je dat op één plek, zonder door de hele code te hoeven zoeken.

## Volgende stappen

- Invoervalidatie
- Betere vormgeving: een groter formulier, en het programma schermvullend
- Een zoekfunctie om medewerkers snel te vinden