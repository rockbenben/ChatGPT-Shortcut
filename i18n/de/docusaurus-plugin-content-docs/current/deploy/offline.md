---
sidebar_label: Offline-Variante (Unternehmens-Intranet)
title: Offline-Bereitstellung AI Short | Unternehmens-Intranet ohne externen Server
description: Die Offline-Variante von AI Short ist für Unternehmen und Teams ohne Internetzugang gedacht. Kein Backend-Server, keine Registrierung, Daten im Browser gespeichert – sofort einsatzbereit.
---

# Offline-Variante

> **Zielgruppe**: IT-Administratoren oder technisch Verantwortliche, die die Bereitstellung übernehmen. Normale Nutzer rufen einfach die vom Administrator bereitgestellte Intranet-Adresse auf — dieses Dokument ist für sie nicht nötig.

**Einsatzszenarien**: Unternehmens-Intranets, Behördennetzwerke, abgeschottete Umgebungen, Campus-Netze und andere Umgebungen **ohne oder mit eingeschränktem Internetzugang**.

Kein Backend, keine Registrierung — alle Daten liegen im Browser. Nach der Bereitstellung öffnet das Intranet-Team einfach den Browser.

## Nutzung im Team

Die Offline-Variante ist eine rein statische Website. Nach der Bereitstellung auf einem Intranet-Server greifen die Mitglieder über die Intranet-Adresse mit ihrem Browser zu:

1. **Der Administrator** stellt die Offline-Variante auf einem Intranet-Server bereit (z. B. `http://192.168.1.100:3000`)
2. **Die Teammitglieder** öffnen diese Adresse im Browser und können Prompts durchsuchen, suchen und kopieren
3. Die **Favoriten und selbst erstellten Prompts jedes Einzelnen sind im eigenen Browser gespeichert**, ohne Überschneidungen
4. Keine Kontoerstellung, keine Softwareinstallation — öffnen und nutzen

![Datenarchitektur der Offline-Variante: Ein Intranet-Server hostet die gemeinsam genutzte, schreibgeschützte Prompt-Bibliothek; Favoriten, Prompts, Sortierung und Tags jedes Nutzers liegen im localStorage des jeweiligen Browsers, getrennt voneinander, ohne Konto](/img/docs/offline-architecture.svg)

:::tip[Tipp]

Die Prompt-Bibliothek (kuratierte Prompts) besteht aus statischen Daten, die beim Build verpackt werden: Alle Nutzer sehen denselben Inhalt. Favoriten, eigene Prompts, Sortierung und Tags jedes Nutzers werden im localStorage des jeweiligen Browsers gespeichert und sind voneinander unabhängig.

:::

## Unterschiede zur Online-Version

| Funktion | Online-Version | Offline-Variante |
| ---- | ------ | ------ |
| Prompts durchsuchen / suchen / filtern | ✅ | ✅ |
| Prompt kopieren / Variablen ausfüllen | ✅ | ✅ |
| Favoritenverwaltung | Server-Speicherung | Lokale Speicherung im Browser |
| Eigene Prompts | Server-Speicherung | Lokale Speicherung im Browser |
| Meine Sammlung (Drag-and-drop-Sortierung, Tags in 11 Farben) | ✅ | ✅ |
| Seite Mein Konto (lokaler Name / Stufe / Datenverwaltung) | ✅ | ✅ (ohne Passwort, ohne Anmeldung) |
| Stufensystem (L00–L09) | ✅ | ✅ |
| Mehrsprachige Unterstützung (18 Sprachen) | ✅ | ✅ |
| Datenimport / -export | ✅ | ✅ (Formate austauschbar) |
| Prompt-Detailseite | ✅ | ✅ (statische Daten, ohne Kommentare) |
| Nutzerregistrierung / -anmeldung | ✅ | ❌ (kein Konto erforderlich) |
| Community-Prompt-Liste / Abstimmung | ✅ | ❌ (Listenseite weist auf reine Online-Verfügbarkeit hin) |
| Kommentare, Diskussionsbereich, KI-Antworten | ✅ | ❌ |

## Datenspeicherung

Die Daten jedes Nutzers liegen im localStorage **seines eigenen Browsers**, unabhängig vom Server:

| Datum | Speicherschlüssel | Beschreibung |
| ---- | ------ | ---- |
| Favoritenliste | `local_favorites` | Array der IDs der favorisierten Prompts |
| Eigene Prompts | `local_user_prompts` | Daten der vom Nutzer erstellten Prompts |
| Sortierung | `local_myspace_order` | Kartenreihenfolge in Meine Sammlung |
| Benutzerdefinierte Tags | `local_custom_tags` | Tag-Definitionen und Zuordnungen |
| Lokaler Name | `local_display_name` | Auf der Seite Mein Konto angezeigter Benutzername |

:::caution[Achtung]

- Der lokale Browserspeicher ist auf etwa 5 MB begrenzt — für den täglichen Gebrauch ausreichend.
- Das Löschen der Browserdaten führt zum Verlust persönlicher Daten — sichern Sie regelmäßig über „Mein Konto → Datenverwaltung → Daten exportieren".
- Nach einem Wechsel von Computer oder Browser müssen die Daten erneut importiert werden.
- **„Cache leeren" in der Offline-Variante löscht dauerhaft alle Daten in diesem Browser** (Favoriten, Prompts, Tags, Sortierung, Name) und ist nicht wiederherstellbar. Die Bedeutung unterscheidet sich von der Online-Version, in der „Cache leeren" lediglich neu synchronisiert. Exportieren Sie vor der Operation ein Backup.

:::

## Bereitstellung

Die Offline-Variante basiert auf dem Branch `offline`. Nach einer einmaligen Bereitstellung durch den Administrator müssen die Teammitglieder nichts weiter tun.

### Bereitstellung mit Docker (empfohlen)

Die einfachste Methode: Eine einzige Befehlszeile genügt, um sie auf einem Intranet-Server laufen zu lassen:

```bash
# vorgefertigtes Image der Offline-Variante verwenden
docker run -d -p 3000:3000 --name aishort-offline ghcr.io/rockbenben/chatgpt-shortcut:offline

# oder über Docker Hub
docker run -d -p 3000:3000 --name aishort-offline rockben/chatgpt-shortcut:offline
```

Nach der Bereitstellung greifen die Teammitglieder über `http://<Server-IP>:3000` zu.

Mit `docker-compose`:

```yml
services:
  aishort-offline:
    container_name: aishort-offline
    image: ghcr.io/rockbenben/chatgpt-shortcut:offline
    ports:
      - "3000:3000"
    restart: unless-stopped
```

### Build aus dem Quellcode

Um Prompt-Inhalte oder die Konfiguration anzupassen:

```bash
# Offline-Branch klonen
git clone -b offline https://github.com/rockbenben/ChatGPT-Shortcut.git
cd ChatGPT-Shortcut

# Abhängigkeiten installieren
yarn

# lokale Entwicklung
yarn start

# einsprachigen Build erstellen (Chinesisch)
yarn build --locale zh-Hans

# alle Sprachen bauen
yarn build
```

Das Build-Ergebnis liegt im Verzeichnis `build/` und lässt sich auf jedem statischen Dateiserver bereitstellen (Nginx, Apache, Caddy usw.). Der Offline-Branch hat keinen Community-Abrufschritt; der Build benötigt kein Internet.

### Beispielkonfiguration für Nginx

```nginx
server {
    listen 3000;
    server_name _;
    root /path/to/build;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

### Bereitstellung auf Plattformen

Bei Vercel, Cloudflare Pages und anderen Plattformen wählen Sie einfach den Branch `offline`; die übrigen Schritte gleichen der Online-Version, siehe [Projektbereitstellung](../deploy).

## Seite Mein Konto

Die Offline-Variante hat kein Kontosystem, behält aber die Seite „Mein Konto" zur Verwaltung lokaler Daten und Backups:

- **Lokale Daten**: zeigt den Namen (über das Bearbeiten-Symbol änderbar); kein Passwort, keine Anmeldung und keine Abmeldung, E-Mail-Adresse leer
- **Stufenkarte**: Die Stufe wird anhand der Anzahl der lokal **öffentlich geteilten** Prompts berechnet, nach denselben Regeln wie in der Online-Version
- **Datenverwaltung**: lokale Daten exportieren, importieren und löschen

## Datenimport und -export

### Export

Öffnen Sie „Mein Konto → Datenverwaltung → Daten exportieren", um persönliche Favoriten und eigene Prompts als JSON-Datei zu exportieren. Die Datei enthält Prompts, Favoriten, Sortierung, benutzerdefinierte Tags und Tag-Zuordnungen.

### Import

Der Import unterstützt folgende JSON-Formate:

- **Backup von diesem Rechner**: stellt Prompts per ID an Ort und Stelle wieder her (auch geänderte Inhalte) und stellt Favoriten, Sortierung, Tag-Definitionen und Tag-Zuordnungen vollständig wieder her
- **Dateien aus anderen Quellen** (einschließlich Export der Online-Version, Export einer älteren Offline-Version, von anderen geteilte Dateien):
  - eigene Prompts → Zusammenführung nach Titel, gleichnamige Einträge überschreiben vorhandene Inhalte nicht
  - kuratierte Favoriten (card) → in die lokalen Favoriten zusammengeführt
  - Community-Favoriten (community) → automatisch in lokale eigene Prompts umgewandelt und privat gehalten
  - MySpace-Sortierung → lokal wiederhergestellt
  - benutzerdefinierte Tags → ergänzend zusammengeführt (vorhandene werden nicht überschrieben)

### Migration von der Online-Version

1. Exportieren Sie die Daten auf der Seite „Mein Konto" der Online-Version (aishort.top)
2. Importieren Sie die JSON-Datei in der Offline-Variante unter „Mein Konto → Datenverwaltung"
3. Community-Favoriten werden automatisch in lokale Prompts umgewandelt, kuratierte Favoriten normal synchronisiert

## Häufige Fragen

### Wie nutzt das Team die Bereitstellung?

Nachdem der Administrator auf dem Intranet-Server bereitgestellt hat, teilt er den Teammitgliedern einfach die Zugriffsadresse mit (z. B. `http://192.168.1.100:3000`). Jeder öffnet sie im Browser — ohne Installation, ohne Registrierung.

### Beeinflussen sich die Daten der Einzelnen?

Nein. Die Favoriten und eigenen Prompts jedes Einzelnen liegen im localStorage seines eigenen Browsers und sind völlig unabhängig. Auf dem Server liegt nur die gemeinsam genutzte Prompt-Bibliothek (schreibgeschützt).

### Können Daten verloren gehen?

Folgende Vorgänge führen zum Verlust persönlicher Daten:

- Löschen der Browserdaten / des Caches
- Surfen im privaten / Inkognito-Modus
- Wechsel von Computer oder Browser
- Klick auf „Gesamten Cache leeren" in „Mein Konto → Datenverwaltung" (die Offline-Variante löscht dabei direkt alle lokalen Daten)

Es empfiehlt sich, wichtige Daten regelmäßig als JSON-Datei über „Mein Konto → Datenverwaltung → Daten exportieren" zu sichern.

### Lassen sich selbst erstellte Prompts im Team teilen?

Ja. Eine Person exportiert die JSON-Datei, die anderen Mitglieder importieren sie über „Mein Konto → Datenverwaltung → Daten importieren"; die Deduplizierung nach Titel erfolgt automatisch, und aus der Datei anderer importierte Prompts überschreiben Ihre gleichnamigen Einträge nicht.

### Wie wird die Prompt-Bibliothek aktualisiert?

Die Prompt-Bibliothek besteht aus statischen Daten, die beim Build verpackt werden. Aktualisierung:

1. Der Administrator holt den neuesten Code des Branches `offline`
2. Er baut neu und stellt neu bereit (oder zieht das neueste Docker-Image)
3. Die Teammitglieder aktualisieren ihren Browser, um die neuen Inhalte zu sehen (persönliche Daten bleiben unberührt)

### Ist das Datenformat der Offline-Variante mit der Online-Version kompatibel?

Ja. Exportierte JSON-Dateien lassen sich in beiden Versionen importieren. Die Prompt-IDs unterscheiden sich (Server-IDs in der Online-Version, zeitstempelbasierte IDs in der Offline-Variante); der Import dedupliziert nach Titel, ohne Konflikte, und Backups der Offline-Variante werden per ID unverändert wiederhergestellt.
