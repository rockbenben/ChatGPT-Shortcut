---
sidebar_label: Prompt personalizzati
title: Prompt personalizzati su AI Short | Creare, modificare e condividere
description: Crea prompt IA su misura e salvali nel tuo account per usarli quando vuoi. Condividili nella community o tienili privati, ed esporta un backup con un clic.
---

# Prompt personalizzati

Dopo l'accesso puoi creare i tuoi prompt, salvarli nell'account e richiamarli quando ti servono. I prompt personalizzati compaiono nella vista "La Mia Collezione".

## Creare un prompt

1. Dopo l'accesso clicca il pulsante "**Crea prompt**" in cima alla pagina
2. Compila il modulo nella finestra "Crea prompt":
   - **Nome del prompt** (obbligatorio): dai un nome al prompt
   - **Contenuto del prompt** (obbligatorio): il testo del prompt; le parti tra parentesi quadre `[...]` vengono riconosciute come variabili
   - **Utilizzo** (facoltativo): descrivi brevemente a cosa serve il prompt, massimo 100 caratteri
   - **Note** (facoltativo): fonte, versioni in altre lingue o annotazioni aggiuntive, massimo 2000 caratteri
3. Sotto il campo del contenuto vengono mostrati in tempo reale i **tag delle variabili**, il numero di caratteri e una stima dei token; se il contenuto è molto lungo ricevi un avviso per accorciarlo o suddividerlo
4. L'interruttore di condivisione in fondo è attivo per default: disattivalo per rendere il prompt visibile solo a te
5. Clicca "Crea prompt" per inviare

![Finestra di creazione di un prompt](/img/docs/user-prompts-create.png)

> 💡 **Esempio** — un prompt "Assistente per il report settimanale":
> - **Nome del prompt**: Assistente per il report settimanale
> - **Contenuto del prompt**: Sei un assistente di scrittura professionale. Scrivi il report settimanale del mio lavoro partendo da queste note, con struttura chiara e punti salienti in evidenza: [attività completate questa settimana]
> - **Utilizzo**: trasformare un elenco disordinato in un report settimanale strutturato
> - **Note**: lo uso ogni lunedì mattina

## Modificare un prompt

Nella vista La Mia Collezione, clicca il pulsante di modifica (matita) sulla scheda di un prompt che hai creato per aprire la finestra "Modifica Prompt", dove puoi:

- Modificare nome, contenuto, utilizzo e note
- Attivare o disattivare la condivisione (pubblico/privato)
- Cliccare "Salva" per aggiornare

Se il prompt è già condiviso pubblicamente, le modifiche aggiornano anche il contenuto nella community.

![Interfaccia di modifica del prompt](/img/docs/user-prompts-edit.png)

## Eliminare un prompt

Nella vista La Mia Collezione, clicca il pulsante di eliminazione (cestino) sulla scheda di un prompt che hai creato e conferma. L'eliminazione è irreversibile: procedi con attenzione.

## Condividere nella community

In creazione e modifica, l'interruttore di condivisione in fondo controlla la visibilità:

- **Attivo (predefinito)**: il prompt compare nella pagina [Prompt della Community](./community); gli altri utenti possono vederlo, votarlo e salvarlo
- **Disattivo**: prompt privato, visibile solo a te; accanto al titolo della scheda compare l'icona a lucchetto

Lo stato di condivisione si può cambiare in qualsiasi momento. I prompt pubblici accumulano i voti positivi ricevuti e contribuiscono al tuo [livello](./account#il-mio-livello).

## Le variabili nel prompt

Nel contenuto del prompt racchiudi tra parentesi quadre le parti che l'utente deve completare, ad esempio `[argomento]` o `[pubblico di riferimento]`:

- In creazione e modifica vengono elencate come **tag delle variabili** sotto il campo di input
- Nella pagina di dettaglio diventano campi "Compila variabili": dopo la compilazione puoi copiare direttamente il testo finale
- Usa nomi di variabile brevi e chiari, facili da capire per chi userà il prompt

## Esportare un backup

1. Vai a "Il mio account" → "Gestione Dati"
2. Clicca il pulsante "**Esporta dati**"
3. Il sistema genera un file JSON e lo scarica automaticamente

L'esportazione include:

- Nome, contenuto, utilizzo, note e stato di condivisione dei prompt
- I tuoi preferiti (prompt curati + prompt della community)
- Ordinamento dei preferiti e tag personalizzati (salvati come campi di backup)

Ti consigliamo di esportare periodicamente un backup per evitare perdite di dati.

## Importare prompt

Per importare prompt e preferiti da un file JSON:

1. Vai a "Il mio account" → "Gestione Dati"
2. Clicca il pulsante "Importa dati" e scegli il file, oppure trascina il file JSON direttamente su quella riga
3. Il sistema unisce i dati automaticamente:
   - **Stesso ID** di un prompt esistente: se il contenuto è cambiato viene aggiornato, se è identico viene saltato
   - **Nessun ID**: importato come nuovo prompt (con lo stato di condivisione indicato nel file; se assente, pubblico)
   - **ID di un altro utente**: importato come nuovo prompt e forzato a privato
   - Preferiti: solo aggiunte, i preferiti esistenti non vengono sovrascritti
4. Al termine dell'importazione i dati vengono aggiornati automaticamente

> Nella versione online l'importazione ripristina solo prompt e preferiti; i campi di ordinamento e tag personalizzati presenti nel file esportato servono solo come backup e non sovrascrivono l'ordinamento né i tag attuali.

### Collaborare in team

Flusso consigliato per condividere prompt all'interno di un team:

1. **Filtrare e condividere**: dopo l'esportazione elimina manualmente i preferiti che non servono, oppure conserva solo i prompt da condividere, e invia il file ai membri del team
2. **Importare**: i membri importano da "Il mio account → Gestione Dati"; i prompt con ID di altre persone diventano automaticamente privati e i dati di ciascuno restano indipendenti
3. **Tutela della privacy**: l'importazione non pubblica nulla; quando serve rendere pubblico qualcosa, ogni membro attiva autonomamente l'interruttore di condivisione

## Documentazione correlata

- [La Mia Collezione](./my-collection) - Preferiti e gestione dei tag
- [Prompt della Community](./community) - Condivisione e votazioni
- [Gestione account](./account) - Accesso, livello e gestione dati
