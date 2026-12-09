---
sidebar_label: Attivare gli aggiornamenti sincronizzati
title: Aggiornamenti sincronizzati di AI Short | Il fork segue l'upstream
description: Mantieni il tuo fork di AI Short aggiornato rispetto all'upstream, risolvi il problema per cui Vercel non segnala gli aggiornamenti e sincronizza con Sync fork di GitHub o un merge manuale.
---

# Attivare gli aggiornamenti sincronizzati

Quando usi il deploy con un clic di Vercel, Vercel **crea un nuovo repository** invece di fare il fork: per questo non percepisce gli aggiornamenti upstream e il progetto resta fermo alla versione vecchia. La soluzione è fare prima il fork e poi importare il fork in Vercel:

1. Nella pagina GitHub del progetto clicca il pulsante **Fork** in alto a destra
2. Apri la [pagina di creazione progetto di Vercel](https://vercel.com/new), scegli nella sezione Import Git Repository il repository appena forkato e distribuisci
3. Da quel momento, a ogni sincronizzazione dell'upstream Vercel ricostruisce automaticamente

## Sincronizzare il codice upstream

### Metodo 1: sincronizzazione dalla pagina GitHub (consigliato)

1. Apri la pagina del repository che hai forkato
2. Sopra il selettore di branch clicca **Sync fork**
3. Clicca **Update branch**

Dopo la sincronizzazione Vercel avvia automaticamente un nuovo deploy. È una funzione nativa di GitHub: non serve configurare Actions aggiuntive.

### Metodo 2: merge manuale locale

```bash
# aggiungi il repository upstream (una sola volta)
git remote add upstream https://github.com/rockbenben/ChatGPT-Shortcut.git

# scarica gli aggiornamenti upstream
git fetch upstream

# unisci al tuo branch (scegli main o speedup/data-retrieval in base al branch di deploy)
git checkout main
git merge upstream/main

# ripubblica sul tuo fork
git push origin main
```

Puoi anche consultare la [documentazione GitHub sulla sincronizzazione dei fork](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/syncing-a-fork).

## Note

- **Scelta del branch**: `main` è la base open source (senza pubblicità né statistica), `speedup/data-retrieval` è il branch di deploy online, la versione offline usa `offline`. Sincronizza il branch corrispondente al tuo metodo di deploy.
- **Concentra le personalizzazioni**: dopo aver modificato titolo del sito, prompt o configurazione, la sincronizzazione upstream può generare conflitti. Metti le modifiche personalizzate in commit separati e, in caso di conflitto, conserva le tue.
- **Non sincronizzare `gh-pages`**: è il branch dei prodotti di deploy, aggiornato automaticamente dalle Actions.
- Metti una Star / Watch al progetto per ricevere in tempo le notifiche sulle nuove funzionalità.
