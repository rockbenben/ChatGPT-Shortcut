---
sidebar_label: Configurazione e personalizzazione
title: Configurazione e personalizzazione di AI Short | Titolo, prompt, backend
description: "Personalizza AI Short: modifica titolo e descrizione del sito, aggiungi prompt alla home, collega un backend personalizzato, con spiegazione dei prodotti di build e dei moduli API."
---

# Configurazione e personalizzazione

AI Short è open source: puoi modificare liberamente nome, descrizione, prompt e backend del sito.

## Titolo e descrizione del sito

Modifica `docusaurus.config.js`:

- `title` / `tagline`: titolo e sottotitolo del sito
- `url` / `baseUrl`: indirizzo di deploy
- `i18n`: lingue e lingua predefinita

Titolo SEO, descrizione e slogan della home sono in `src/data/constants.tsx` (`TITLE`, `DESCRIPTION`, `SLOGAN`, `SITE_NAME` e così via).

## Documentazione e presentazione

Modifica i file corrispondenti nella cartella `docs/`; le traduzioni nelle altre lingue sono in `i18n/<locale>/docusaurus-plugin-content-docs/current/`. La struttura della barra laterale è in `sidebars.js`.

## Prompt della home

I dati di origine sono in `src/data/prompt.json`: un array in cui ogni oggetto raccoglie tutte le versioni linguistiche sotto chiavi come `zh` / `en` / `ja`. Per aggiungere un prompt il formato è il seguente:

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

- I valori di `tags` sono in `src/data/tags.tsx`; per aggiungere un tag vanno aggiunte anche le traduzioni nelle 18 lingue (`i18n/<locale>/code.json`)
- `website` è il link alla fonte; se non c'è, usa `null`
- `weight` è il peso di ordinamento; l'ordine predefinito della home dipende anche da `ALL_IDS` in `src/data/constants.tsx`

Dopo la modifica esegui `python CodeUpdateHandler.py`: lo script

1. divide e genera `src/data/prompt_<locale>.json` per lingua
2. genera, per ogni prompt e ogni lingua, `src/data/cards/<id>_<locale>.json` (con consigli correlati, meta title/description, FAQ, data di pubblicazione)
3. genera le raccolte predefinite di preferiti / altri prompt in `src/data/default/`
4. esegue la conversione semplificato/tradizionale con OpenCC
5. genera i file di wrapper della home per ogni lingua `i18n/<locale>/docusaurus-plugin-content-pages/index.tsx` (per la lingua predefinita si usa direttamente `src/pages/index.tsx`)

![Pipeline dei dati: i dati principali di prompt.json vengono divisi per lingua con python CodeUpdateHandler.py, generando i file prompt di ogni lingua e i JSON delle schede per ogni id, con conversione semplificato/tradizionale via OpenCC](/img/docs/data-pipeline.svg)

`src/data/meta_cards.json` è la fonte editoriale di titoli/descrizioni SEO di ogni prompt, `src/data/meta_faqs.json` è la fonte delle FAQ delle pagine di dettaglio; entrambi vengono incorporati da `CodeUpdateHandler.py` nelle schede corrispondenti per lingua.

> **Attenzione**: imposta `id` a 500 o più per evitare conflitti con gli ID dei prompt esistenti o dei contenuti della community. `CodeUpdateHandler.py` genera i dati delle schede, mentre le shell delle pagine di dettaglio sono generate da `scripts/genPromptPages.mjs`: entrambi vengono eseguiti automaticamente dagli hook pre tramite `scripts/generate.mjs`, non serve creare file di pagina a mano. I prompt personalizzati non hanno di default meta description curate né dati dei commenti.

## File generati in fase di build

I seguenti file sono generati dagli script: **non modificarli a mano** (molti sono anche in `.gitignore`):

| Prodotto generato | Script di generazione |
| --- | --- |
| `src/css/antd.dark.css` (stili antd chiaro e scuro) | `scripts/genAntdCss.mjs` |
| `src/pages/prompt/<id>.tsx` e shell per ogni lingua | `scripts/genPromptPages.mjs` |
| `src/data/communitySnapshot.json` (snapshot della prima schermata della community) | `scripts/genCommunitySnapshot.mjs` |
| `src/data/community/` (corpus completo della community, solo branch di deploy) | `scripts/genCommunityData.mjs` |
| `/community-data/*.json` (frammenti same-origin) | `plugin-community-shards.js` (`postBuild`) |

`scripts/generate.mjs` è l'unico punto di orchestrazione: `prestart` / `predev` / `pretypecheck` / `prebuild` / `predeploy` sono tutti solo `node scripts/generate.mjs [--prod]`. Lo script salta i generatori che non esistono nel branch corrente, quindi lo stesso codice funziona su `speed` / `main` / `offline`. In sviluppo lo snapshot della community è di default uno stub vuoto (senza rete); solo con `--prod` vengono scaricati i dati reali.

## Backend personalizzato

Il progetto si collega di default a un backend condiviso (accesso, preferiti, community, commenti, sincronizzazione tra dispositivi dipendono da lui); `src/api` fornisce il contratto delle interfacce completo come riferimento. Il servizio backend non è open source; se ti serve un **self-hosting completo con backend**, vedi [Scegliere la forma di deploy](../deploy#scegliere-la-forma-di-deploy).

Struttura dei moduli API:

```
src/api/
├── index.ts        # punto di esportazione unificato
├── config.ts       # configurazione degli URL API
├── client.ts       # client Axios (con interceptor di autenticazione)
├── token.ts        # lettura/scrittura del token (indipendente da axios, per non introdurre axios nel bundle principale)
├── auth.ts         # API di autenticazione (login/registrazione/OAuth/senza password)
├── user.ts         # informazioni utente
├── prompts.ts      # CRUD dei prompt + ricerca + voto
├── favorites.ts    # aggiornamento incrementale dei preferiti
├── myspace.ts      # dati del mio spazio (fonte dati principale)
├── comments.ts     # sistema di commenti
├── homepage.ts     # dati delle schede della home (letti da JSON statico, non dal backend)
└── sessionCache.ts # tracce locali da pulire al logout (condivise dai tre percorsi di logout)
```

Meccanismo di caching: i dati API usano `lscache` insieme a ETag per un caching intelligente — quando il server restituisce 304 Not Modified si riutilizza direttamente la cache locale, riducendo il trasferimento di dati. I dati dei prompt della home sono impacchettati per lingua come JSON statico e non passano dal backend.

## Tema e stili

- I token del tema Ant Design sono in `src/theme/antdTokens.mjs`, condivisi da `src/theme/Root.tsx` (`ConfigProvider` a runtime) e da `scripts/genAntdCss.mjs` (estrazione statica in fase di build)
- Le variabili CSS a livello di sito e le due palette chiara/scura sono in `src/css/custom.css`
- Dopo aver modificato i token o l'uso dei componenti, esegui `node scripts/genAntdCss.mjs --force` per rigenerare forzatamente gli stili, poi `yarn start` per l'anteprima
