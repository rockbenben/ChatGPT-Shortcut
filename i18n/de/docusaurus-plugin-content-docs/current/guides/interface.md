---
sidebar_label: Schnittstellen-Leitfaden
title: AI Short Schnittstellen-Leitfaden | Tag-Filter und intelligente Suche
description: "Beherrschen Sie die AI Short-Oberfläche: Startseiten-Layout, Tag-Filter, Stichwortsuche, Kartendetails und das Ausfüllen von Variablen, um den passenden Prompt schnell zu finden."
---

# Schnittstellen-Leitfaden

Die Startseite von AI Short gliedert sich von oben nach unten in vier Bereiche: **Markenbereich**, **Kategoriefilter-Leiste**, **Suchfeld** und **Liste der Prompt-Karten**. Nach der Anmeldung kommen die Ansichtsumschaltung, das Erstellen von Prompts und das Kontomenü hinzu. Dieser Abschnitt zeigt, wie Sie damit schnell finden, was Sie suchen.

![](/img/docs/interface-home.png)

## Markenbereich

Oben auf der Seite stehen Markenname, ein Slogan und die unterstützten Modelle (ChatGPT, DeepSeek, Claude, Gemini usw.); darunter die Einstiegsschaltflächen:

- **Nicht angemeldet**: „Community-Prompts" + „Anmelden"
- **Angemeldet**: Ansichtsumschaltung („Entdecken" ⇄ „Meine Sammlung"), „Prompt erstellen", und rechts das Einstellungsmenü („Mein Konto", „Abmelden")

> 💡 AiShort lässt alle kuratierten Prompts ohne Anmeldung durchsuchen, suchen und kopieren. Die Anmeldung dient nur dem Sammeln, Erstellen, Synchronisieren und Teilen.

## Kategoriefilter

Filtert Prompts nach Themengebiet und Funktion. Standardmäßig werden die 8 meistgenutzten Kategorien angezeigt; der Rest verbirgt sich unter „**Mehr (17)**", und ein Klick zeigt alle 25 Tags.

- Ein Klick auf „**Alle**" hebt den Tag-Filter auf
- Nach Auswahl eines Tags erscheint links „**Filter löschen (n)**", mit dem sich Tags und Stichwörter auf einmal zurücksetzen lassen
- Sind **2 Tags oder mehr** ausgewählt, erscheint oben rechts der Umschalter **OR / AND**:
  - **OR** (Standard): zeigt Prompts, die auf mindestens einen Tag passen
  - **AND**: zeigt nur Prompts, die auf alle Tags passen

Auf Mobilgeräten lässt sich die Tag-Zeile horizontal scrollen; nach dem Aufklappen von „Mehr" werden die Tags in Zeilen umgebrochen.

![](/img/docs/interface-filter.png)

## Stichwortsuche

Durchsucht Titel, Beschreibung, Inhalt und Anmerkungen der Prompts.

- Am Desktop fokussiert **`Strg + K`** (`⌘ + K` unter macOS) das Suchfeld, `Esc` verlässt es
- Die Suche auf der Startseite betrifft die **kuratierten Prompts**; nach der Anmeldung werden auch Ihre **Favoriten** und **eigenen Prompts** durchsucht
- Bei ausgewählten Tags ist der Suchbereich auf diese Tags beschränkt
- Suchergebnisse und Filterergebnisse werden nach **Kopierhäufigkeit** sortiert
- Findet die Startseite nichts, wird automatisch zusätzlich in den [Community-Prompts](./community) gesucht; Ergebnisse aus der Community werden als solche gekennzeichnet

![](/img/docs/interface-search.png)

> Eine fehlgeschlagene Suche (Netzwerk- oder Dienstfehler) und „keine Treffer" sind zwei verschiedene Zustände: Bei einem Fehler erscheinen „Daten konnten nicht geladen werden" und die Schaltfläche „Erneut versuchen" — es wird nicht so getan, als gäbe es keine Treffer.

## Prompt-Karten

Kuratierte Prompts folgen standardmäßig der redaktionellen Empfehlungsreihenfolge; nach Suche oder Filterung werden sie nach Kopierhäufigkeit sortiert.

### Karteninformationen

Jede Karte zeigt Titel, Beschreibung, Tags und Quellenlink. Das Flammen-Symbol mit Zahl oben rechts gibt die kumulierte Kopierhäufigkeit an; bei Community-Prompts werden zusätzlich Autor und Zahl der positiven/negativen Stimmen angezeigt.

### Details ansehen

- Ein Klick auf eine beliebige Stelle der Karte öffnet das **Detailfenster**: vollständiger Inhalt, Übersetzung, Anmerkungen sowie direktes Ausfüllen der Variablen und Kopieren
- Ein Klick auf den Kartentitel öffnet die **Detailseite**: neben dem Inhalt auch Empfehlungen, FAQ, Teilen-Schaltfläche und Diskussionsbereich

![](/img/docs/prompt-card.webp)

### Prompt kopieren

Klicken Sie auf „**Kopieren**" am unteren Rand der Karte oder auf der Detailseite. Bei Prompts mit `[Platzhaltern]` können Sie zuerst über „Platzhalter ausfüllen" ergänzen und dann „Ausgefüllten kopieren" verwenden.

### Prompt zu Favoriten hinzufügen

Nach der Anmeldung erscheint auf jeder Karte eine Herz-Schaltfläche — ein Klick fügt den Prompt zu [Meine Sammlung](./my-collection) hinzu.

## Listenladen

Die Liste der kuratierten Prompts lädt **beim Scrollen ans Ende automatisch nach**, ohne manuelles Umblättern. Bei einem Ladefehler erscheinen am Listenende „Daten konnten nicht geladen werden" und die Schaltfläche „Erneut versuchen".

Die schwebende Teilen-Schaltfläche unten rechts auf der Seite empfiehlt AiShort an Freunde — Systemfreigabe, Link kopieren sowie X, Telegram, LinkedIn, WhatsApp, Facebook, Reddit und Weibo.

## Ansicht Meine Sammlung

Nach der Anmeldung wechseln Sie zu „**Meine Sammlung**": Das Layout unterscheidet sich von „Entdecken". Oben stehen Ihre Statistiken und das Stufenabzeichen, darunter Typfilter, benutzerdefinierte Tags und Suchfeld. Details unter [Meine Sammlung](./my-collection).

## Verwandte Dokumentation

- [Erste Schritte](./getting-started) - Grundlegende Nutzung
- [Meine Sammlung](./my-collection) - Favoriten, Tags und Sortierung
- [Community-Prompts](./community) - Entdecken und Teilen
