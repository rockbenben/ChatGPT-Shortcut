---
sidebar_label: Versione offline (rete aziendale)
title: Deploy offline di AI Short | Rete aziendale senza server esterni
description: La versione offline di AI Short è pensata per aziende e team che non possono accedere a Internet. Nessun server backend, nessuna registrazione, dati salvati nel browser e pronta all'uso.
---

# Versione con deploy offline

> **A chi è rivolto**: all'amministratore IT o al responsabile tecnico che si occupa del deploy. Gli utenti normali accedono all'indirizzo intranet predisposto dall'amministratore e non devono leggere questa pagina.

**Scenari d'uso**: reti aziendali interne, reti governative, ambienti riservati, reti scolastiche e in generale tutti gli ambienti in cui **non è possibile o non è comodo accedere a Internet**.

Nessun backend, nessuna registrazione: tutti i dati sono salvati nel browser. Dopo il deploy il team apre il browser e usa subito lo strumento.

## Come il team la usa

La versione offline è un sito puramente statico. Dopo il deploy su un server della rete interna, i membri del team possono usarlo aprendo l'indirizzo intranet dal browser:

1. **L'amministratore** distribuisce la versione offline su un server della rete interna (ad esempio `http://192.168.1.100:3000`)
2. **I membri del team** aprono quell'indirizzo nel browser e possono sfogliare, cercare e copiare i prompt
3. I **preferiti e i prompt creati da ciascuno restano nel proprio browser**, indipendenti gli uni dagli altri
4. Nessuna registrazione, nessun software da installare: si apre e si usa

![Architettura dei dati della versione offline: un server della rete interna ospita la libreria dei prompt condivisa in sola lettura, mentre preferiti, prompt, ordinamento e tag di ogni utente restano nel localStorage del suo browser, indipendenti e senza account](/img/docs/offline-architecture.svg)

:::tip[Nota]

La libreria dei prompt (prompt curati) è dato statico impacchettato in fase di build: tutti gli utenti vedono lo stesso contenuto. Preferiti, prompt personalizzati, ordinamento e tag di ciascun utente sono salvati nel localStorage del rispettivo browser, in modo indipendente.

:::

## Differenze rispetto alla versione online

| Funzione | Versione online | Versione offline |
| ---- | ------ | ------ |
| Sfogliare/cercare/filtrare i prompt | ✅ | ✅ |
| Copiare i prompt / compilare le variabili | ✅ | ✅ |
| Gestione dei preferiti | Sul server | Memoria locale del browser |
| Prompt personalizzati | Sul server | Memoria locale del browser |
| La Mia Collezione (trascinamento, tag a 11 colori) | ✅ | ✅ |
| Pagina Il mio account (nickname/livello/gestione dati locale) | ✅ | ✅ (senza password né accesso) |
| Sistema di livelli (L00–L09) | ✅ | ✅ |
| Supporto multilingue (18 lingue) | ✅ | ✅ |
| Importazione/esportazione dei dati | ✅ | ✅ (formati interoperabili) |
| Pagina di dettaglio del prompt | ✅ | ✅ (dati statici, senza commenti) |
| Registrazione/accesso utenti | ✅ | ❌ (nessun account) |
| Elenco prompt della community / voto | ✅ | ❌ (la pagina elenco indica che è disponibile solo online) |
| Commenti, discussione, risposte IA | ✅ | ❌ |

## Memorizzazione dei dati

I dati di ogni utente sono salvati nel localStorage del **proprio browser**, indipendentemente dal server:

| Dato | Chiave di storage | Descrizione |
| ---- | ------ | ---- |
| Elenco dei preferiti | `local_favorites` | Array degli ID dei prompt salvati |
| Prompt personalizzati | `local_user_prompts` | Dati dei prompt creati dall'utente |
| Ordinamento | `local_myspace_order` | Ordine delle schede in La Mia Collezione |
| Tag personalizzati | `local_custom_tags` | Definizione dei tag e relazioni di assegnazione |
| Nickname locale | `local_display_name` | Nome utente mostrato nella pagina Il mio account |

:::caution[Attenzione]

- La memoria locale del browser ha un limite di circa 5MB, sufficiente per l'uso quotidiano.
- Cancellare i dati del browser fa perdere i dati personali: consigliamo di eseguire backup periodici con "Il mio account → Gestione Dati → Esporta dati".
- Cambiando computer o browser i dati vanno importati di nuovo.
- **Nella versione offline "Svuota cache" elimina in modo permanente tutti i dati di questo browser** (preferiti, prompt, tag, ordinamento, nickname), senza possibilità di recupero. La semantica è diversa dalla "Svuota cache" della versione online, che si limita a risincronizzare. Prima dell'operazione esporta un backup.

:::

## Deploy

La versione offline si basa sul branch `offline`. Dopo che l'amministratore ha completato il deploy una volta, i membri del team non devono fare nulla.

### Deploy con Docker (consigliato)

Il metodo più semplice: una riga di comando per farlo girare sul server della rete interna:

```bash
# usa l'immagine precompilata della versione offline
docker run -d -p 3000:3000 --name aishort-offline ghcr.io/rockbenben/chatgpt-shortcut:offline

# oppure usa Docker Hub
docker run -d -p 3000:3000 --name aishort-offline rockben/chatgpt-shortcut:offline
```

Dopo il deploy i membri del team possono usarlo aprendo `http://<IP del server>:3000`.

Con `docker-compose`:

```yml
services:
  aishort-offline:
    container_name: aishort-offline
    image: ghcr.io/rockbenben/chatgpt-shortcut:offline
    ports:
      - "3000:3000"
    restart: unless-stopped
```

### Build dai sorgenti

Se devi personalizzare i contenuti dei prompt o modificare la configurazione:

```bash
# clona il branch della versione offline
git clone -b offline https://github.com/rockbenben/ChatGPT-Shortcut.git
cd ChatGPT-Shortcut

# installa le dipendenze
yarn

# sviluppo locale
yarn start

# build di una sola lingua (cinese)
yarn build --locale zh-Hans

# build di tutte le lingue
yarn build
```

Il prodotto della build è nella cartella `build/`, distribuibile su qualsiasi server di file statici (Nginx, Apache, Caddy e altri). Il branch offline non ha la fase di download della community, quindi la build non richiede Internet.

### Esempio di configurazione Nginx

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

### Deploy su piattaforme

Per il deploy su piattaforme come Vercel o Cloudflare Pages basta scegliere il branch `offline`: gli altri passi sono identici alla versione online, dettagli in [Deploy del progetto](../deploy).

## La pagina Il mio account

La versione offline non ha un sistema di account, ma mantiene la pagina "Il mio account" per gestire il profilo locale e i backup:

- **Profilo locale**: mostra il nickname (modificabile cliccando l'icona di modifica); non ci sono password, accesso o logout, e l'email è vuota
- **Scheda livello**: calcola il livello in base al numero di prompt **condivisi pubblicamente in locale**, con le stesse regole della versione online
- **Gestione dati**: esportazione, importazione e cancellazione dei dati locali

## Importazione ed esportazione dei dati

### Esportare

Vai a "Il mio account → Gestione Dati → Esporta dati" per esportare preferiti personali e prompt creati in un file JSON. Il file esportato contiene prompt, preferiti, ordinamento, tag personalizzati e appartenenza ai tag.

### Importare

Sono supportati file JSON nei seguenti formati:

- **Backup esportato da questo dispositivo**: ripristina i prompt per ID (anche il contenuto modificato viene recuperato) e ripristina completamente preferiti, ordinamento, definizioni dei tag e appartenenza ai tag
- **File da altre fonti** (compresi export della versione online, export di vecchie versioni offline, file condivisi da altri):
  - prompt utente → unione con deduplicazione per titolo; le voci con lo stesso nome non sovrascrivono il contenuto già presente in locale
  - preferiti curati (card) → uniti ai preferiti locali
  - preferiti della community (community) → convertiti automaticamente in prompt locali personalizzati e mantenuti privati
  - ordinamento MySpace → ripristinato in locale
  - tag personalizzati → aggiunti in coda (senza sovrascrivere quelli esistenti)

### Migrare dalla versione online

1. Nella pagina "Il mio account" della versione online (aishort.top) esporta i dati
2. Nella versione offline importa quel file JSON da "Il mio account → Gestione Dati"
3. I preferiti della community vengono convertiti automaticamente in prompt locali; i preferiti curati si sincronizzano normalmente

## Domande frequenti

### Come usa il team dopo il deploy?

Dopo che l'amministratore ha distribuito la versione offline sul server della rete interna, basta comunicare ai membri del team l'indirizzo di accesso (ad esempio `http://192.168.1.100:3000`). Ognuno lo apre nel browser, senza installare nulla e senza registrarsi.

### I dati di ciascuno si influenzano?

No. Preferiti e prompt creati da ogni persona sono salvati nel localStorage del rispettivo browser, completamente indipendenti. Sul server c'è solo la libreria dei prompt condivisa (in sola lettura).

### I dati possono andare persi?

Le seguenti operazioni causano la perdita dei dati personali:

- cancellazione dei dati/cache del browser
- navigazione in modalità privata/incognito
- cambio di computer o browser
- clic su "Svuota tutta la cache" in "Il mio account → Gestione Dati" (nella versione offline elimina direttamente tutti i dati locali)

Consigliamo di fare backup periodici dei dati importanti in file JSON tramite "Il mio account → Gestione Dati → Esporta dati".

### Si possono condividere i prompt personalizzati nel team?

Sì. Una persona esporta il file JSON e gli altri membri lo importano da "Il mio account → Gestione Dati → Importa dati": la deduplicazione avviene automaticamente per titolo e l'importazione dei prompt presenti nei file altrui non sovrascrive le voci con lo stesso nome già presenti.

### Come aggiornare la libreria dei prompt?

La libreria dei prompt è dato statico impacchettato in fase di build. Per aggiornarla:

1. L'amministratore scarica il codice più recente del branch `offline`
2. Ricostruisce e rideploya (oppure scarica l'immagine Docker più recente)
3. I membri del team aggiornano il browser e vedono subito i nuovi contenuti (i dati personali non sono toccati)

### Il formato dati della versione offline è compatibile con quello online?

Sì. Il JSON esportato si può importare in entrambe le versioni. Gli ID dei prompt sono diversi (la versione online usa gli ID del server, quella offline ID basati sul timestamp), ma all'importazione la deduplicazione per titolo evita i conflitti; i backup della versione offline vengono invece ripristinati per ID senza modifiche.
