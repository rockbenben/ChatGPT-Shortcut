---
sidebar_label: Konfiguration und Anpassung
title: Konfiguration und Anpassung AI Short | Titel, Prompts und eigenes Backend
description: Passen Sie AI Short an — ändern Sie Titel und Beschreibung der Website, fügen Sie Startseiten-Prompts hinzu und binden Sie ein eigenes Backend an, inklusive Beschreibung der Build-Artefakte und der API-Modulstruktur.
---

# Konfiguration und Anpassung

AI Short ist open source: Name der Website, Beschreibung, Prompts und Backend lassen sich frei ändern.

## Titel und Beschreibung der Website

Bearbeiten Sie `docusaurus.config.js`:

- `title` / `tagline`: Titel und Untertitel der Website
- `url` / `baseUrl`: Bereitstellungsadresse
- `i18n`: Sprachen und Standardsprache

SEO-Titel, Beschreibung und Slogan der Startseite stehen in `src/data/constants.tsx` (`TITLE`, `DESCRIPTION`, `SLOGAN`, `SITE_NAME` usw.).

## Dokumentation und Vorstellung

Ändern Sie die entsprechenden Dateien im Verzeichnis `docs/`; die Übersetzungen anderer Sprachen liegen in `i18n/<locale>/docusaurus-plugin-content-docs/current/`. Die Struktur der Seitenleiste ist in `sidebars.js` definiert.

## Startseiten-Prompts

Die Quelldaten liegen in `src/data/prompt.json` — ein Array, in dem jedes Objekt alle Sprachversionen unter den Sprachcodes `zh` / `en` / `ja` usw. speichert. Ein neuer Prompt folgt diesem Format:

```json
{
  "zh": {
    "title": "custom prompt",
    "prompt": "custom prompt",
    "description": "custom description",
    "remark": "custom mark"
  },
  "en": {
    "title": "custom prompt",
    "prompt": "custom prompt",
    "description": "custom description",
    "remark": "custom mark"
  },
  "website": null,
  "tags": ["music"],
  "id": 500,
  "weight": 1
}
```

- die Werte von `tags` stehen in `src/data/tags.tsx`; ein neuer Tag erfordert zugleich die Übersetzung in allen 18 Sprachen (`i18n/<locale>/code.json`)
- `website` ist der Quellenlink; gibt es keinen, `null` eintragen
- `weight` dient als Sortiergewicht; die Standardreihenfolge der Startseite hängt außerdem von `ALL_IDS` in `src/data/constants.tsx` ab

Nach der Bearbeitung führen Sie `python CodeUpdateHandler.py` aus; das Skript:

1. teilt auf und erzeugt `src/data/prompt_<locale>.json` pro Sprache
2. erzeugt `src/data/cards/<id>_<locale>.json` für jeden Prompt und jede Sprache (verwandte Empfehlungen, Meta-Titel/-Beschreibung, FAQ, Veröffentlichungsdatum)
3. erzeugt die Standardkarten-Sets (Favoriten / Sonstige) in `src/data/default/`
4. führt die Konvertierung vereinfacht/traditionell mit OpenCC durch
5. erzeugt die Startseiten-Hüllendateien je Sprache `i18n/<locale>/docusaurus-plugin-content-pages/index.tsx` (die Standardsprache verwendet direkt `src/pages/index.tsx`)

![Datenpipeline: Die Hauptdaten prompt.json werden über python CodeUpdateHandler.py nach Sprache aufgeteilt, wodurch die Prompt-Dateien jeder Sprache und die Karten-JSONs jeder id entstehen, mit Konvertierung vereinfacht/traditionell über OpenCC](/img/docs/data-pipeline.svg)

`src/data/meta_cards.json` ist die Bearbeitungsquelle der SEO-Titel/-Beschreibungen jedes Prompts und `src/data/meta_faqs.json` die der FAQ der Detailseiten; beide werden von `CodeUpdateHandler.py` nach Sprache in die jeweiligen Karten eingebettet.

> **Hinweis**: Es wird empfohlen, `id` auf über 500 zu setzen, um Konflikte mit vorhandenen Prompt- oder Community-IDs zu vermeiden. `CodeUpdateHandler.py` erzeugt die Kartendaten, die Gerüste der Detailseiten werden von `scripts/genPromptPages.mjs` erzeugt — beide laufen automatisch über `scripts/generate.mjs` in den Pre-Hooks, ohne manuelles Anlegen von Seitendateien. Ein eigener Prompt hat standardmäßig keine kuratierte Meta-Beschreibung und keine Kommentardaten.

## Zur Build-Zeit erzeugte Artefakte

Die folgenden Dateien werden von Skripten erzeugt und **sollten nicht von Hand bearbeitet werden** (die meisten stehen auch in `.gitignore`):

| Artefakt | Generierungsskript |
| --- | --- |
| `src/css/antd.dark.css` (antd-Stile für hell und dunkel) | `scripts/genAntdCss.mjs` |
| `src/pages/prompt/<id>.tsx` und die Hüllen je Sprache | `scripts/genPromptPages.mjs` |
| `src/data/communitySnapshot.json` (Community-Snapshot der ersten Seite) | `scripts/genCommunitySnapshot.mjs` |
| `src/data/community/` (vollständiger Community-Korpus, nur Bereitstellungs-Branch) | `scripts/genCommunityData.mjs` |
| `/community-data/*.json` (gleich originierte Shards) | `plugin-community-shards.js` (`postBuild`) |

`scripts/generate.mjs` ist der einzige Orchestrierungseinstieg: `prestart` / `predev` / `pretypecheck` / `prebuild` / `predeploy` sind alle nur `node scripts/generate.mjs [--prod]`. Das Skript überspringt Generatoren, die im aktuellen Branch nicht vorhanden sind, sodass derselbe Code in den Branches `speed` / `main` / `offline` funktioniert. In der Entwicklung schreibt der Community-Snapshot standardmäßig einen leeren Stub (ohne Netzwerk); nur `--prod` ruft echte Daten ab.

## Eigenes Backend

Das Projekt verbindet sich standardmäßig mit einem gemeinsam genutzten Backend (Anmeldung, Favoriten, Community, Kommentare und geräteübergreifende Synchronisierung hängen davon ab); `src/api` bietet einen vollständigen Schnittstellenvertrag als Referenz. Der Backend-Dienst selbst ist nicht open source; für ein **vollständiges Self-Hosting mit Backend** siehe [Bereitstellungsvariante wählen](../deploy#bereitstellungsvariante-wählen).

Struktur der API-Module:

```
src/api/
├── index.ts        # einheitlicher Export-Einstieg
├── config.ts       # Konfiguration der API-URL
├── client.ts       # Axios-Client (mit Authentifizierungs-Interceptoren)
├── token.ts        # Token lesen/schreiben (unabhängig von axios, damit axios nicht ins Hauptpaket gelangt)
├── auth.ts         # Authentifizierungs-API (Anmeldung/Registrierung/OAuth/passwortlos)
├── user.ts         # Nutzerinformationen
├── prompts.ts      # Prompt-CRUD + Suche + Abstimmung
├── favorites.ts    # inkrementelle Aktualisierung der Favoriten
├── myspace.ts      # Daten von Mein Bereich (zentrale Datenquelle)
├── comments.ts     # Kommentarsystem
├── homepage.ts     # Kartendaten der Startseite (alles aus statischem JSON, ohne Backend)
└── sessionCache.ts # lokale Spuren, die bei der Abmeldung gelöscht werden (von allen drei Abmeldewegen genutzt)
```

Cache-Mechanismus: Die API-Daten nutzen `lscache` in Kombination mit ETag für intelligentes Caching — bei einer 304 Not Modified des Servers wird der lokale Cache wiederverwendet, was die Datenübertragung reduziert. Die Prompt-Daten der Startseite sind je Sprache als statisches JSON verpackt und laufen nicht über das Backend.

## Theme und Stile

- die Ant-Design-Theme-Tokens stehen in `src/theme/antdTokens.mjs` und werden von `src/theme/Root.tsx` (Laufzeit-`ConfigProvider`) und `scripts/genAntdCss.mjs` (statische Extraktion beim Build) gemeinsam genutzt
- die CSS-Variablen der Website und die beiden Farbsets für hell/dunkel stehen in `src/css/custom.css`
- nach Änderungen an Tokens oder Komponentenverwendung führen Sie `node scripts/genAntdCss.mjs --force` aus, um die Stile neu zu erzeugen, und dann `yarn start` zur Vorschau
