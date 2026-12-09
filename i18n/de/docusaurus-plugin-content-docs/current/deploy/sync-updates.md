---
sidebar_label: Automatische Updates aktivieren
title: AI Short Synchronisierung | Fork automatisch dem Upstream folgen
description: Lassen Sie Ihren AI Short-Fork den Upstream-Updates folgen — lösen Sie das Problem, dass Vercel keine Updates meldet, mithilfe von GitHubs Sync fork oder einer manuellen Zusammenführung.
---

# Automatische Updates aktivieren

Bei der Vercel-Bereitstellung in einem Klick **erstellt Vercel standardmäßig ein neues Repository** statt eines Forks; daher kann es Upstream-Updates nicht erkennen, und das Projekt bleibt auf einer alten Version stehen. Die Lösung: zuerst forken, dann den Fork in Vercel importieren:

1. Klicken Sie auf der GitHub-Projektseite oben rechts auf **Fork**
2. Öffnen Sie die [Seite für ein neues Vercel-Projekt](https://vercel.com/new), wählen Sie bei Import Git Repository das soeben geforkte Repository und stellen Sie es bereit
3. Bei jeder Synchronisierung des Upstreams baut Vercel automatisch neu

## Upstream-Code synchronisieren

### Methode 1: Synchronisierung über die GitHub-Seite (empfohlen)

1. Öffnen Sie die Seite Ihres geforkten Repositorys
2. Klicken Sie über den Branches auf **Sync fork**
3. Klicken Sie auf **Update branch**

Nach der Synchronisierung löst Vercel automatisch eine Bereitstellung aus. Dies ist eine native GitHub-Funktion; eine zusätzliche Actions-Konfiguration ist nicht nötig.

### Methode 2: Manuelle Zusammenführung lokal

```bash
# Upstream-Repository hinzufügen (nur einmal nötig)
git remote add upstream https://github.com/rockbenben/ChatGPT-Shortcut.git

# Upstream-Updates abrufen
git fetch upstream

# In Ihren Branch zusammenführen (main oder speedup/data-retrieval je nach Bereitstellungsbranch)
git checkout main
git merge upstream/main

# Zurück in Ihren Fork pushen
git push origin main
```

Sie können auch die [GitHub-Dokumentation zur Fork-Synchronisierung](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/syncing-a-fork) konsultieren.

## Hinweise

- **Branch-Auswahl**: `main` ist die Open-Source-Basis (ohne Werbung/Statistiken), `speedup/data-retrieval` der Online-Bereitstellungsbranch, und die Offline-Variante nutzt `offline`. Synchronisieren Sie den Branch, der zu Ihrer Bereitstellungsart passt.
- **Anpassungen bündeln**: Nach Änderungen an Website-Titel, Prompts oder Konfiguration kann die Upstream-Synchronisierung Konflikte erzeugen. Legen Sie Ihre Anpassungen in einem separaten Commit ab und behalten Sie bei Konflikten Ihre Änderungen bei.
- **`gh-pages` nicht synchronisieren**: Das ist der Branch der Bereitstellungsartefakte, der von Actions automatisch aktualisiert wird.
- Vergeben Sie einen Star / Watch für das Projekt, um über neue Funktionen informiert zu werden.
