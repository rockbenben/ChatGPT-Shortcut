---
sidebar_label: Projektbereitstellung
title: AI Short Bereitstellungsleitfaden | Vercel/Docker-Konfiguration in einem Klick
description: Stellen Sie das AI Short-Prompt-Projekt schnell bereit! Vercel, Cloudflare, Docker und weitere Varianten, einschließlich benutzerdefinierter Konfiguration und automatischer Updates.
---

# Projektbereitstellung

> **Zielgruppe**: Entwickler, die AiShort selbst hosten oder anpassen möchten. Normale Nutzer können einfach [aishort.top](https://www.aishort.top) verwenden — dieses Dokument ist für sie nicht nötig.

## Bereitstellungsvariante wählen

Wählen Sie zunächst je nach Bedarf eine Bereitstellungsvariante:

| Variante                                   | Backend                             | Beschreibung                                                                                                                                                                                                                |
| ------------------------------------------ | ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Standardbereitstellung** (Standard)      | Nutzt das offizielle gemeinsam genutzte Backend | Nach dem Fork lassen sich Website-Name, Beschreibung, Prompts usw. anpassen (siehe [Konfiguration und Anpassung](./deploy/configuration)); Anmeldung, Favoriten, Community und Synchronisierung sind sofort einsatzbereit |
| **Offline-Variante**                       | Kein Backend, Daten lokal im Browser | Unternehmens-Intranets, Behördennetzwerke und andere Umgebungen ohne Internet, ohne Konto                                                                                                                                   |
| **Vollständiges Self-Hosting mit Backend** | Eigenes Backend                     | Für ein eigenes Kontosystem, volle Datenkontrolle und eine private Community                                                                                                                                                 |

Die ersten beiden Varianten folgen diesem Dokument. Für die dritte ist der Backend-Dienst nicht open source: [Kontaktieren Sie den Entwickler per E-Mail](mailto:qingwhat@gmail.com) mit einer kurzen Beschreibung Ihres Einsatzzwecks und Umfangs — Sie erhalten dann eine Bereitstellungslösung und Support.

## Bereitstellungsdokumentation

Der Bereitstellungsablauf ist in mehrere Seiten gegliedert, die Sie je nach Bedarf lesen:

- **[Standardbereitstellung](./deploy/standard)** —— Nutzt das offizielle gemeinsam genutzte Backend; vier Möglichkeiten: lokaler Build, Vercel, Cloudflare Pages und Docker.
- **[Offline-Variante](./deploy/offline)** —— Offline-Lösung für Unternehmens-Intranets, Behördennetzwerke und Umgebungen ohne Internetzugang, ohne Backend und Konto.
- **[Konfiguration und Anpassung](./deploy/configuration)** —— Titel und Beschreibung der Website, Prompts ändern sowie ein eigenes Backend anbinden.
- **[Automatische Updates aktivieren](./deploy/sync-updates)** —— Den Fork automatisch dem Upstream folgen lassen, um nicht ins Hintertreffen zu geraten.
