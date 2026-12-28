---
sidebar_label: Kontoverwaltung
title: Kontoverwaltung AI Short | Google-Anmeldung und passwortlose Anmeldung
description: Google-Anmeldung mit einem Klick, passwortlose Anmeldung per E-Mail und schneller Zugriff auf persönliche Favoriten. Erfahren Sie mehr über Stufenfortschritt, Datenverwaltung und Sicherheitseinstellungen der Kontoseite.
---

# Kontoverwaltung

AiShort lässt sich auch ohne Anmeldung nutzen — **nach der Anmeldung** können Sie jedoch Favoriten anlegen, eigene Prompts erstellen, in der Community teilen und geräteübergreifend synchronisieren. Dieser Abschnitt beschreibt Anmeldung, Registrierung, Kontoseite und Datenverwaltung.

## Anmeldemethoden

Klicken Sie oben auf der Startseite auf „**Anmelden**", um das Anmeldefenster zu öffnen: Es bietet zwei Methoden sowie die Anmeldung mit einem Klick über Google.

### Passwort-Anmeldung

Melden Sie sich mit **Benutzername oder registrierter E-Mail-Adresse** und Passwort an. Bei vergessenem Passwort klicken Sie unter dem Eingabefeld auf „Passwort vergessen".

Beim Wechsel der Anmeldemethode bleibt der Benutzername oder die E-Mail-Adresse erhalten. Zum Zurücksetzen des Passworts ist eine gültige registrierte E-Mail-Adresse erforderlich.

### Passwortlose Anmeldung

1. Wechseln Sie zu „**E-Mail-Link**" und geben Sie Ihre registrierte E-Mail-Adresse ein (Benutzername funktioniert ebenfalls)
2. Klicken Sie auf „**Anmeldelink erhalten**" — ein Anmeldelink wird an Ihre E-Mail-Adresse gesendet
3. Öffnen Sie den Link in der E-Mail, um sich anzumelden

Kein Passwort zum Merken — ideal, wenn Sie sich nicht oft anmelden. Der Link ist zeitlich begrenzt; klicken Sie ihn daher zeitnah an.

### Anmeldung mit Google

Klicken Sie auf die Google-Schaltfläche unten im Anmeldefenster und erteilen Sie die Berechtigung im sich öffnenden Fenster. Bei der ersten Anmeldung wird automatisch ein Konto erstellt.

![](/img/docs/account-login.png)

## Konto erstellen

1. Klicken Sie im Anmeldefenster auf „**Jetzt registrieren**", um zur Registrierung zu wechseln
2. Füllen Sie Benutzername, E-Mail-Adresse und Passwort aus und stimmen Sie den „Nutzungsbedingungen" und der „Datenschutzrichtlinie" zu
3. Klicken Sie auf „Registrieren" — nach erfolgreicher Registrierung sind Sie automatisch angemeldet

![](/img/docs/account-register.png)

## Seite Mein Konto

Nach der Anmeldung öffnen Sie oben das Einstellungsmenü → „**Mein Konto**", um zur Kontoseite zu gelangen (Sie können auch direkt `/user` aufrufen). Die Seite besteht aus drei Teilen:

- **Kontokarte**: Avatar (Anfangsbuchstabe des Benutzernamens), Benutzername, E-Mail-Adresse und Kontotyp (Google-Konto / E-Mail-Konto)
- **Stufenkarte**: aktuelle Stufe, Fortschritt und Hinweis zur nächsten Stufe
- **Statistiken**: meine Prompts, öffentlich geteilt, Favoriten, benutzerdefinierte Tags sowie ein Schnellzugang zu „Meine Sammlung"

Darunter folgen die Karten „Datenverwaltung" und „Sicherheitseinstellungen".

![Seite Mein Konto](/img/docs/account-profile.png)

### Benutzername ändern

Klicken Sie auf das Bearbeiten-Symbol neben dem Benutzernamen, geben Sie den neuen Namen ein und drücken Sie Enter oder klicken Sie auf die Schaltfläche zum Speichern; mit Esc brechen Sie ab.

### Meine Stufe

Die Stufe wird automatisch anhand der **Anzahl Ihrer öffentlich geteilten Prompts** berechnet, insgesamt 10 Stufen (L0–L9, auf der Seite als L00–L09 angezeigt):

| Stufe | Name          | Benötigte öffentlich geteilte Prompts |
| ----- | ------------- | ------------------------------------- |
| L0    | Neuling       | 0                                     |
| L1    | Bronze        | 1                                     |
| L2    | Silber        | 3                                     |
| L3    | Gold          | 8                                     |
| L4    | Platin        | 18                                    |
| L5    | Diamant       | 35                                    |
| L6    | Saphir        | 60                                    |
| L7    | Rubin         | 100                                   |
| L8    | Smaragd       | 160                                   |
| L9    | Sternenstaub  | 260                                   |

Die Stufenkarte zeigt die aktuelle Stufe und den Fortschritt „Noch N teilen für …". Ein Klick auf die Karte öffnet das Fenster „**Alle Stufen anzeigen**" mit einer Vorschau aller 10 Stufen, ihrer Freischaltbedingungen und Ihres aktuellen Fortschritts.

### Datenverwaltung

- **Prompts exportieren** — exportiert Prompts, Favoriten, Sortierung und benutzerdefinierte Tags als JSON-Datei (über der Schaltfläche wird angezeigt, wie viele Prompts und Favoriten enthalten sind)
- **Prompts importieren** — klicken Sie auf die Schaltfläche, um eine JSON-Datei auszuwählen, oder ziehen Sie die Datei direkt auf diese Zeile; die Daten werden automatisch zusammengeführt (Regeln unter [Eigene Prompts → Prompts importieren](./user-prompts#prompts-importieren))
- **Cache leeren** — leert den lokalen Browser-Cache und synchronisiert neu mit dem Server. Favoriten und eigene Prompts gehen nicht verloren; verwenden Sie sie bei nicht synchronen Daten oder Anzeigeproblemen

### Sicherheitseinstellungen

- **Passwort → Bearbeiten** — öffnet das Fenster zum Passwortwechsel; E-Mail-Konten müssen zuerst das aktuelle Passwort eingeben, Google-Konten setzen direkt ein neues Passwort
- **Passwort vergessen** — geben Sie Ihre registrierte E-Mail-Adresse ein, klicken Sie auf „E-Mail zum Zurücksetzen senden" und folgen Sie dem Link in der E-Mail
- **Abmelden** — meldet dieses Gerät ab und leert den lokalen Sitzungs-Cache


## Kontoseite ohne Anmeldung öffnen

Wenn Sie `/user` direkt aufrufen, ohne angemeldet zu sein, zeigt die Seite „Melden Sie sich an, um Ihr Konto zu sehen" mit einer Anmelde-Schaltfläche und einem Rückweg zur Startseite. Bei einem Ladefehler erscheint „Erneut versuchen" — ein Fehler wird nicht als leere Seite getarnt.

## Verwandte Dokumentation

- [Erste Schritte](./getting-started) - Grundlegende Nutzung
- [Meine Sammlung](./my-collection) - Favoritenverwaltung
- [Eigene Prompts](./user-prompts) - Erstellen und Verwalten
