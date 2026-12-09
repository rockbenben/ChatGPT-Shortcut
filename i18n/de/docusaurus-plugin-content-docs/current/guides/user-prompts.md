---
sidebar_label: Eigene Prompts
title: AI Short Eigene Prompts | Erstellen, Bearbeiten und Teilen
description: Erstellen Sie eigene KI-Prompts und speichern Sie sie in Ihrem Konto, um sie jederzeit aufzurufen. Teilen Sie sie in der Community oder halten Sie sie privat – mit Backup-Export in einem Klick.
---

# Eigene Prompts

Nach der Anmeldung können Sie eigene Prompts erstellen und im Konto speichern, um sie jederzeit aufzurufen. Eigene Prompts erscheinen in der Ansicht „Meine Sammlung".

## Prompt erstellen

1. Klicken Sie nach der Anmeldung oben auf der Seite auf „**Prompt erstellen**"
2. Füllen Sie das Formular im Fenster „Prompt erstellen" aus:
   - **Prompt-Name** (Pflichtfeld): Geben Sie dem Prompt einen Namen
   - **Prompt-Inhalt** (Pflichtfeld): der Prompt-Text; eckige Klammern `[...]` werden als Variablen erkannt
   - **Verwendung** (optional): kurze Beschreibung, wofür der Prompt dient, maximal 100 Zeichen
   - **Anmerkungen** (optional): Quelle, Versionen in anderen Sprachen oder ergänzende Hinweise, maximal 2 000 Zeichen
3. Unter dem Inhaltsfeld werden live die **Variablen-Tags**, die Zeichenzahl und eine Token-Schätzung angezeigt; bei besonders langem Inhalt erscheint ein Hinweis zum Kürzen oder Aufteilen
4. Der Teilen-Schalter unten ist standardmäßig aktiviert — deaktivieren Sie ihn, damit der Prompt nur für Sie sichtbar ist
5. Klicken Sie auf „Prompt erstellen", um abzusenden

![Fenster zum Erstellen eines Prompts](/img/docs/user-prompts-create.png)

> 💡 **Beispiel** — ein Prompt „Assistent für Wochenberichte":
> - **Prompt-Name**: Assistent für Wochenberichte
> - **Prompt-Inhalt**: Sie sind ein professioneller Schreibassistent. Erstellen Sie aus dem folgenden Inhalt den Wochenbericht dieser Woche — klar gegliedert und mit hervorgehobenen Kernpunkten: [diese Woche erledigte Aufgaben]
> - **Verwendung**: eine reine Auflistung in einen strukturierten Wochenbericht verwandeln
> - **Anmerkungen**: einmal pro Woche am Montagmorgen verwenden

## Prompt bearbeiten

In der Ansicht Meine Sammlung öffnen Sie über die Bearbeiten-Schaltfläche (Stift) auf der Karte eines selbst erstellten Prompts das Fenster „Prompt bearbeiten" und können:

- Name, Inhalt, Verwendung und Anmerkungen ändern
- den Freigabestatus wechseln (öffentlich/privat)
- mit „Speichern" aktualisieren

Ist der Prompt bereits öffentlich geteilt, werden Änderungen auch in der Community aktualisiert.

![Oberfläche zum Bearbeiten eines Prompts](/img/docs/user-prompts-edit.png)

## Prompt löschen

In der Ansicht Meine Sammlung klicken Sie auf die Löschen-Schaltfläche (Papierkorb) auf der Karte eines selbst erstellten Prompts und bestätigen. Das Löschen ist endgültig — bitte sorgfältig vorgehen.

## In der Community teilen

Beim Erstellen oder Bearbeiten steuert der Teilen-Schalter unten die Sichtbarkeit:

- **Aktiviert (Standard)**: Der Prompt erscheint auf der Seite [Community-Prompts](./community), andere Nutzer können ihn sehen, abstimmen und favorisieren
- **Deaktiviert**: privater Prompt, nur für Sie sichtbar; neben dem Kartentitel erscheint ein Schloss-Symbol

Der Freigabestatus kann jederzeit gewechselt werden. Öffentliche Prompts sammeln positive Stimmen und zählen für Ihre [Stufe](./account#meine-stufe).

## Variablen in einem Prompt

Setzen Sie im Prompt-Inhalt die Teile in eckige Klammern, die Nutzer ergänzen sollen, z. B. `[Thema]`, `[Zielgruppe]`:

- beim Erstellen/Bearbeiten werden sie unter dem Eingabefeld als „Variablen-Tags" aufgelistet
- die Detailseite macht daraus Eingabefelder zum „Platzhalter ausfüllen"; nach dem Ausfüllen lässt sich das fertige Ergebnis direkt kopieren
- wählen Sie kurze, eindeutige Variablennamen, damit Nutzer sie leicht verstehen

## Backup exportieren

1. Öffnen Sie „Mein Konto" → Bereich „Datenverwaltung"
2. Klicken Sie auf „**Daten exportieren**"
3. Eine JSON-Datei wird erzeugt und automatisch heruntergeladen

Der Export enthält:

- Name, Inhalt, Verwendung, Anmerkungen und Freigabestatus der Prompts
- Ihre Favoriten (kuratierte Favoriten + Community-Favoriten)
- Sortierreihenfolge der Favoriten und benutzerdefinierte Tags (als Backup-Felder gespeichert)

Regelmäßige Exporte als Backup werden empfohlen, um Datenverlust vorzubeugen.

## Prompts importieren

Importieren Sie Prompts und Favoriten aus einer JSON-Datei:

1. Öffnen Sie „Mein Konto" → Bereich „Datenverwaltung"
2. Klicken Sie auf „Daten importieren", um eine Datei auszuwählen, oder ziehen Sie die JSON-Datei direkt auf diese Zeile
3. Die Daten werden automatisch zusammengeführt:
   - **gleiche ID** wie ein vorhandener Prompt: bei geändertem Inhalt aktualisiert, bei identischem Inhalt übersprungen
   - **keine ID**: als neuer Prompt importiert (gemäß dem Freigabestatus in der Datei, standardmäßig öffentlich)
   - **ID gehört zu jemand anderem**: als neuer Prompt importiert und zwangsweise auf privat gesetzt
   - Favoriten: nur hinzugefügt, vorhandene Favoriten werden nicht überschrieben
4. Nach Abschluss des Imports werden die Daten automatisch aktualisiert

> In der Online-Version stellt der Import nur Prompts und Favoriten wieder her; die Felder für Sortierung und benutzerdefinierte Tags in der Exportdatei dienen nur als Backup und überschreiben weder Ihre aktuelle Sortierung noch Ihr Tag-System.

### Teamzusammenarbeit

Empfohlener Ablauf zum Teilen von Prompts im Team:

1. **Filtern und teilen**: Löschen Sie nach dem Export nicht benötigte Favoriten oder behalten Sie nur die zu teilenden Prompts und senden Sie die Datei an die Teammitglieder
2. **Importieren**: Mitglieder importieren über „Mein Konto → Datenverwaltung"; Prompts mit fremder ID werden automatisch privat, die Daten der Mitglieder bleiben getrennt
3. **Datenschutz**: Der Import macht nichts öffentlich; wer veröffentlichen möchte, aktiviert selbst den Teilen-Schalter

## Verwandte Dokumentation

- [Meine Sammlung](./my-collection) - Favoriten und Tag-Verwaltung
- [Community-Prompts](./community) - Teilen und Abstimmen
- [Kontoverwaltung](./account) - Anmeldung, Stufen und Datenverwaltung
