## What it does

A Java application for creating and maintaining a staff database. Employees can be added, displayed, edited and deleted. The data is stored in a SQLite database.

<video src="/images/projects/personalverwaltung/demo.mp4" controls muted></video>

## Features

- Add employees
- Edit employees
- Delete employees
- Track attendance: one click sets an employee to present (green) or absent (red)
- Store data in a SQLite database
- Error handling, for example when deleting an employee who is not in the database

## Screenshots

![The form of the staff administration app](/images/projects/personalverwaltung/form.png)
*The form for entering and editing employees.*

<div class="image-pair">
  <img src="/images/projects/personalverwaltung/status-1.png" alt="Employee with status absent, shown in red" />
  <img src="/images/projects/personalverwaltung/status-2.png" alt="The same employee after one click: present, shown in green" />
</div>

*Attendance: green is present, red is absent. One click changes the status, and the colour updates immediately.*

<div class="image-pair">
  <img src="/images/projects/personalverwaltung/error-1.png" alt="Choosing an employee to delete" />
  <img src="/images/projects/personalverwaltung/error-2.png" alt="Error message: the employee is not in the database" />
</div>

*When you try to delete an employee who is not in the database, the program catches the error neatly with a clear message.*

## Structure

The code is divided into three layers, each with its own task:

**Interface (Swing)**
- `Ausgabe`: the main window with the table and the buttons. Each row gets a colour: green for present, red for absent.
- `MitarbeiterTableModel`: connects the table to the data. Clicking the *Status* checkbox saves the change immediately, and the row changes colour right away.
- `MitarbeiterFormular`: the form for a new employee. It is built automatically from the list of fields, with text fields, a checkbox for the status and a drop-down menu for the department.
- `Eingabe`: the dialogs for adding, editing and deleting, with confirmations and error messages.

**Logic**
- `Verwaltung`: manages the list of employees, finds employees by ID and assigns new IDs.

**Data**
- `Speicher`: the connection to the SQLite database via JDBC. Creates the table itself on first start.
- `Mitarbeiter`: one employee, plus the central list of fields from which the form, the table and the SQL queries are built.
- `Abteilung`: the list of departments for the drop-down menu.

**Database**

One table, `personalverwaltung`, with an `Id` as primary key and the columns Nachname, Vorname, Adresse, Hausnummer, Plz, Wohnort, Telefon, Geburtsdatum, Status and Abteilung.

**A piece of code: safe updates**

When updating, the column name is first checked against the known fields. Only then is it used in the query, and the values go through a `PreparedStatement`. This protects the database against SQL injection.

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

## Technology

- **Java**
- **Swing** for the graphical interface
- **SQLite** as the database, via **JDBC**

## What I learned

The hardest part was keeping the code clear and organised. That is why I worked a lot with methods, each with a single task.

Connecting to a database was new to me. For the first time, I worked out how this is done in Java, and wrote the method `verbinden()` for it.

To keep things clear, everything you might want to change later is at the top of the code, in constants, such as the SQL queries. If something needs to change, you do it in one place, without having to search through the whole code.

## Next steps

- Input validation
- Better design: a larger form and a full-screen window
- A search function to find employees quickly