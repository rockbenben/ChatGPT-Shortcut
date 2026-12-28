---
sidebar_label: Meine Sammlung
title: AI Short Meine Sammlung | Tag-Kategorien und Drag-and-drop-Sortierung
description: Sammeln Sie Ihre Lieblings-KI-Prompts und organisieren Sie sie mit benutzerdefinierten Tags. Drag-and-drop-Sortierung und Suche für eine ganz persönliche Prompt-Bibliothek.
---

# Meine Sammlung

Nach der Anmeldung können Sie in der Ansicht **Meine Sammlung** Ihre Lieblings-Prompts wie Lesezeichen organisieren — Drag-and-drop-Sortierung, benutzerdefinierte Tags, Filtern nach Tags, damit Sie sie schnell wiederfinden. Ihre selbst erstellten Prompts erscheinen hier ebenfalls.

:::tip[Online-Version und Offline-Version]

In der Online-Version werden die Favoriten auf dem Server gespeichert (Anmeldung erforderlich); in der [Offline-Variante](../deploy/offline) liegen sie im Browser (localStorage, ohne Anmeldung), mit weitgehend identischen Funktionen.

:::

## Ansichtsumschaltung

Die Umschalt-Schaltfläche oben auf der Seite bietet zwei Modi:

- **Entdecken**: die öffentlichen kuratierten Prompts durchsuchen
- **Meine Sammlung**: Ihre Favoriten und eigenen Prompts anzeigen

Der Browser merkt sich Ihre Wahl und kehrt beim nächsten Besuch automatisch zur zuletzt verwendeten Ansicht zurück. Sie können die Ansicht auch über die Links `/?view=explore` und `/?view=collection` direkt festlegen.

![Ansicht Meine Sammlung](/img/docs/my-collection-view.webp)

## Favoriten-Überblick

Am Desktop stehen die Statistik und das Levelabzeichen oben in der Sammlung.

- vier Statistiken: **Gesamt** / **Meine Prompts** / **Favoriten** / **Benutzerdefinierte Tags**
- ein **Stufenabzeichen** (L0–L9, angezeigt als L00–L09) — es steigt mit der **Anzahl Ihrer öffentlich geteilten Prompts**; ein Klick darauf öffnet [Mein Konto](./account) mit den Stufendetails

## Favorit hinzufügen

Klicken Sie auf einer Karte oder Detailseite auf die Herz-Schaltfläche „Favoriten", um den Prompt zu Meine Sammlung hinzuzufügen.

Das Sammeln eines Community-Prompts gibt automatisch eine positive Stimme ab und verhilft guten Inhalten zu mehr Sichtbarkeit.

## Filtern und Suchen

Die Werkzeugleiste oben in der Favoritenansicht hilft beim schnellen Finden:

- Umschalter mit drei Positionen **Alle / Prompts / Favoriten**, um nach Typ zu filtern
- ein Klick auf einen benutzerdefinierten Tag-Chip filtert nach Tag (immer nur ein Tag aktiv; erneuter Klick hebt die Auswahl auf)
- das Suchfeld sucht nach Stichwörtern (am Desktop fokussiert **`Strg + K`**, `Esc` verlässt es)

Wenn keine Filter aktiv sind und Ihre Sammlung keine Treffer enthält, werden zuerst die ausgewählten Prompts und dann die Community-Prompts durchsucht. Lassen sich die Vorschläge nicht laden, klicken Sie auf **Erneut versuchen**. Ihre Suchanfrage bleibt erhalten.

![Keine Treffer in Ihrer Sammlung. Vorschläge konnten nicht geladen werden.](/img/docs/collection-retry/collection-retry-de.png)

## Benutzerdefinierte Tags

Versehen Sie Favoriten mit Tags, um sie besser zu ordnen.

### Tag hinzufügen

1. Klicken Sie in der Werkzeugleiste auf „**Tags verwalten**"
2. Geben Sie den Tag-Namen ein und wählen Sie mit einem Klick auf einen Farbpunkt eine von **11 vordefinierten Farben**
3. Klicken Sie auf „Hinzufügen": Nach dem Speichern steht der Tag in der Filterleiste zur Verfügung

### Tags verwalten

Im Fenster „Tags verwalten" können Sie:

- den Namen eines Tags ändern
- seine Farbe ändern (11 vordefinierte Farben)
- einen Tag löschen

Ein Tag-Name darf nicht leer sein; ist ein Tag leer, ist die Schaltfläche „Speichern" deaktiviert. Das Löschen eines Tags entfernt nur den Tag selbst — Prompts und Favoriten bleiben unberührt.

![Fenster zur Tag-Verwaltung](/img/docs/my-collection-tag.png)

Jeder Tag braucht einen eigenen Namen. Wenn die Suche keine Treffer liefert, können Sie die Filter zurücksetzen und den Suchbegriff behalten.

Tippe auf den Hinweis bei „Speichern“, um zum leeren oder doppelten Tag-Namen zu springen.

![Tippe auf den Hinweis bei „Speichern“, um zum leeren oder doppelten Tag-Namen zu springen.](/img/docs/tag-validation.png)

### Tags einem Prompt zuweisen

Klicken Sie auf das Tag-Symbol einer Karte (grau, wenn kein Tag vorhanden ist) und haken Sie die zuzuordnenden Tags in der Dropdown-Liste an:

- mehrere Tags können gleichzeitig angehakt werden
- beim Schließen der Liste wird automatisch gespeichert
- solange noch keine benutzerdefinierten Tags existieren, öffnet ein Klick auf das Tag-Symbol direkt das Fenster „Tags verwalten"

## Drag-and-drop-Sortierung

In der Ansicht Meine Sammlung lässt sich die Reihenfolge der Karten per Drag-and-drop ändern:

1. Ziehen Sie am Griff links an der Karte
2. Lassen Sie die Karte an der Zielposition los
3. Die neue Reihenfolge wird automatisch gespeichert (Online-Version: auf dem Server, Offline-Version: im Browser)

Bei aktivem Filter ändert das Ziehen nur die relative Reihenfolge der sichtbaren Karten. Schlägt das Speichern fehl, springt die Karte automatisch an ihre vorherige Position zurück und ein Hinweis erscheint. Tastaturnutzer können eine Karte mit Leertaste/Enter aufnehmen, mit den Pfeiltasten bewegen und mit Leertaste/Enter ablegen.

![Drag-and-drop-Sortierung](/img/docs/my-collection-drag.webp)

## Favoriten entfernen und ungültige Einträge

Klicken Sie auf das Herz-Symbol einer Karte, um den Favoriten zu entfernen. Wenn der ursprüngliche Autor eines Community-Prompts die Freigabe aufgehoben hat, zeigt die Karte einen Hinweisbalken:

- **Private Kopie speichern**: kopiert den Inhalt des Prompts in einen eigenen privaten Prompt und entfernt anschließend den Favoriten
- **Aus den Favoriten entfernen**: entfernt nur diesen Favoriten

Ein ungültiger Eintrag ohne lokalen Cache lässt sich nur entfernen, nicht in privat umwandeln.

## Verwandte Dokumentation

- [Eigene Prompts](./user-prompts) - Prompts erstellen und verwalten
- [Schnittstellen-Leitfaden](./interface) - Suche und Filter
- [Kontoverwaltung](./account) - Anmeldung und Einstellungen
