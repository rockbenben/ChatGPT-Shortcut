---
sidebar_label: La Mia Collezione
title: La Mia Collezione su AI Short | Tag personalizzati e trascinamento
description: Salva i prompt IA che preferisci e organizzali con tag personalizzati. Ordinamento con trascinamento e ricerca per costruire la tua libreria su misura.
---

# La Mia Collezione

Dopo l'accesso, la vista **La Mia Collezione** ti permette di organizzare i prompt che preferisci come segnalibri: trascinamento per ordinare, tag personalizzati, filtri per tag per richiamarli al volo. Anche i prompt che crei compaiono qui.

:::tip[Versione online e versione offline]

Nella versione online i preferiti sono salvati sul server (serve l'accesso); nella [versione con deploy offline](../deploy/offline) i dati restano nel browser (localStorage, nessun accesso richiesto), con funzionalità sostanzialmente identiche.

:::

## Cambiare vista

In cima alla pagina il pulsante di cambio vista offre due modalità:

- **Esplora**: sfoglia i prompt curati pubblici
- **La Mia Collezione**: mostra i tuoi preferiti + i prompt personalizzati

Il browser ricorda la tua scelta e alla visita successiva torna automaticamente all'ultima vista. Puoi anche specificarla direttamente con i link `/?view=explore` e `/?view=collection`.

![La vista La Mia Collezione](/img/docs/my-collection-view.webp)

## Panoramica della collezione

Su desktop, le statistiche e il badge del livello appaiono in cima alla raccolta.

- Quattro statistiche: **Totale** / **I miei prompt** / **Preferiti** / **Tag personalizzati**
- Un **badge di livello** (L0–L9, visualizzato come L00–L09): sale in base al **numero di prompt che hai condiviso pubblicamente**. Clicca il badge per aprire [Il mio account](./account) e vedere i dettagli del livello

## Aggiungere ai preferiti

Clicca il pulsante a cuore "Salva nei preferiti" sulla scheda o nella pagina di dettaglio del prompt per aggiungerlo alla tua collezione.

Salvare nei preferiti un prompt della community registra automaticamente un voto positivo, aiutando i contenuti di qualità a ottenere più visibilità.

## Filtri e ricerca

La barra degli strumenti in cima alla vista della collezione permette di trovare subito ciò che cerchi:

- Tre filtri per tipo: **Tutto / Prompt / Preferiti**
- Clicca un chip di tag personalizzato per filtrare per tag (ne vale uno alla volta; cliccando di nuovo lo annulli)
- Cerca per parola chiave (su desktop **`Ctrl + K`** per portare il focus, **`Esc`** per uscire)

Se non hai impostato filtri e la raccolta non contiene risultati, la ricerca passa prima ai prompt selezionati e poi a quelli della community. Se i suggerimenti non si caricano, seleziona **Riprova** per ripetere la ricerca senza riscrivere il testo.

![Nessun risultato nella tua raccolta. Impossibile caricare i suggerimenti.](/img/docs/collection-retry/collection-retry-it.png)

## Tag personalizzati

Aggiungi tag ai prompt salvati per classificarli.

### Aggiungere un tag

1. Clicca "**Gestisci Tag**" nella barra degli strumenti
2. Inserisci il nome del tag e scegli uno degli **11 colori predefiniti** cliccando il pallino colorato
3. Clicca "Aggiungi": dopo il salvataggio puoi filtrare per quel tag nella barra dei filtri

### Gestire i tag

Nella finestra "Gestisci Tag" puoi:

- Rinominare un tag
- Cambiarne il colore (11 colori predefiniti)
- Eliminare un tag

Il nome del tag non può essere vuoto: se ci sono tag senza nome, il pulsante "Salva" è disabilitato. Eliminare un tag rimuove solo il tag: prompt e preferiti non vengono toccati.

![Finestra di gestione dei tag](/img/docs/my-collection-tag.png)

Ogni tag deve avere un nome univoco. Se non trovi risultati, rimuovi i filtri per mantenere le parole chiave.

Tocca l’avviso accanto a Salva per passare al nome del tag mancante o duplicato.

![Tocca l’avviso accanto a Salva per passare al nome del tag mancante o duplicato.](/img/docs/tag-validation.png)

### Assegnare i tag ai prompt

Clicca l'icona dei tag sulla scheda (grigia se non ci sono tag) e spunta nel menu a discesa i tag da associare:

- Puoi selezionare più tag contemporaneamente
- Alla chiusura del menu la selezione viene salvata automaticamente
- Se non hai ancora creato tag personalizzati, cliccando l'icona dei tag si apre direttamente la finestra "Gestisci Tag"

## Ordinamento con trascinamento

Nella vista La Mia Collezione puoi riordinare le schede trascinandole:

1. Trascina la maniglia a sinistra della scheda
2. Rilascia nella posizione desiderata
3. Il nuovo ordine viene salvato automaticamente (sul server nella versione online, nel browser nella versione offline)

Quando è attivo un filtro, il trascinamento cambia solo l'ordine relativo delle schede visibili. Se il salvataggio fallisce, la posizione torna a quella precedente e viene mostrato un avviso. Chi usa la tastiera può afferrare la scheda con Spazio/Invio, spostarla con le frecce e rilasciarla con Spazio/Invio.

![Ordinamento con trascinamento](/img/docs/my-collection-drag.webp)

## Rimuovere preferiti e voci non più disponibili

Clicca l'icona a cuore sulla scheda per rimuovere il prompt dai preferiti. Se l'autore di un prompt della community smette di condividerlo, la scheda mostra un avviso:

- **Salva copia privata**: copia il contenuto del prompt in un tuo prompt privato e poi rimuovilo dai preferiti
- **Rimuovi dai preferiti**: rimuove solo questa voce

Le voci non più disponibili e senza cache locale possono essere solo rimosse, non convertite in private.

## Documentazione correlata

- [Prompt personalizzati](./user-prompts) - Creare e gestire i prompt
- [Guida all'interfaccia](./interface) - Ricerca e filtri
- [Gestione account](./account) - Accesso e impostazioni
