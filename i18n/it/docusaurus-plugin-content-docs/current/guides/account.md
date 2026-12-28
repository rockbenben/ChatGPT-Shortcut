---
sidebar_label: Gestione account
title: Gestione account AI Short | Accesso con Google e senza password
description: Accesso con Google in un clic e link via email senza password per ritrovare subito i tuoi preferiti. Livello, gestione dati e impostazioni di sicurezza nella pagina del tuo account.
---

# Gestione account

AiShort funziona anche senza accesso, ma **dopo l'accesso** puoi salvare i prompt che preferisci, creare i tuoi, condividerli con la community e sincronizzarli tra dispositivi. Questa pagina spiega accesso, registrazione, pagina dell'account e gestione dei dati.

## Metodi di accesso

Clicca "**Accedi**" in alto nella home per aprire la finestra di accesso: offre due metodi, più l'accesso con Google in un clic.

### Accesso con password

Accedi con **nome utente o email registrata** + password. Se hai dimenticato la password, clicca "Password dimenticata" sotto il campo.

Cambiando metodo di accesso, il nome utente o l’email inseriti vengono mantenuti. Per reimpostare la password serve un indirizzo email valido registrato.

### Accesso senza password

1. Passa a "**Via email**" e inserisci l'email registrata (è supportato anche il nome utente)
2. Clicca "**Ottieni link di accesso**": il link viene inviato alla tua casella di posta
3. Apri il link nell'email per effettuare l'accesso

Niente password da ricordare: ideale se non accedi spesso. Il link ha una validità limitata, quindi aprilo appena lo ricevi.

### Accesso con Google

Clicca il pulsante Google in fondo alla finestra di accesso e completa l'autorizzazione nella finestra che si apre. Al primo accesso l'account viene creato automaticamente.

![](/img/docs/account-login.png)

## Registrare un account

1. Nella finestra di accesso clicca "**Registrati ora**" per passare alla registrazione
2. Compila nome utente, email e password e accetta i "Termini di servizio" e la "Politica sulla privacy"
3. Clicca "Registrati": al termine l'accesso è automatico

![](/img/docs/account-register.png)

## La pagina Il mio account

Dopo l'accesso clicca il menu impostazioni in alto → "**Il mio account**" per aprire la pagina dell'account (puoi anche aprire direttamente `/user`). La pagina è divisa in tre parti:

- **Scheda account**: avatar (iniziale del nome utente), nome utente, email e tipo di account (Account Google / Account e-mail)
- **Scheda livello**: livello attuale, progresso di avanzamento e suggerimento per il livello successivo
- **Statistiche**: i miei prompt, Condivisi, preferiti, tag personalizzati e un accesso rapido a "La Mia Collezione"

Sotto ci sono le due schede "Gestione Dati" e "Impostazioni di sicurezza".

![La pagina del mio account](/img/docs/account-profile.png)

### Modificare il nome utente

Clicca l'icona di modifica accanto al nome utente, digita il nuovo nome e premi Invio o clicca il pulsante di salvataggio; `Esc` annulla.

### Il mio livello

Il livello è calcolato automaticamente in base al **numero di prompt che hai condiviso pubblicamente**: 10 livelli in tutto (L0–L9, visualizzati come L00–L09):

| Livello | Nome                 | Prompt condivisi pubblicamente |
| ------- | -------------------- | ------------------------------ |
| L0      | Esploratore Novizio  | 0                              |
| L1      | Bronzo               | 1                              |
| L2      | Argento              | 3                              |
| L3      | Oro                  | 8                              |
| L4      | Platino              | 18                             |
| L5      | Diamante             | 35                             |
| L6      | Zaffiro              | 60                             |
| L7      | Rubino               | 100                            |
| L8      | Smeraldo             | 160                            |
| L9      | Polvere di Stelle    | 260                            |

La scheda del livello mostra il livello attuale e il progresso "condividi altri N per passare a ...". Cliccando la scheda si apre la finestra "Visualizza tutti i livelli", dove puoi vedere i nomi dei 10 livelli, le condizioni di sblocco e i tuoi progressi attuali.

### Gestione dati

- **Esporta prompt** — esporta prompt, preferiti, ordinamento e tag personalizzati in un file JSON (sopra il pulsante viene mostrato quanti prompt e preferiti sono inclusi)
- **Importa prompt** — clicca il pulsante e scegli un file JSON, oppure trascina il file direttamente su questa riga; il sistema unisce i dati automaticamente (regole in [Prompt personalizzati → Importare prompt](./user-prompts#importare-prompt))
- **Svuota cache** — svuota la cache locale del browser e risincronizza dal server. Preferiti e prompt personalizzati non vanno persi; usalo quando i dati non si sincronizzano o la visualizzazione è anomala

### Impostazioni di sicurezza

- **Password → Modifica** — apre la finestra di cambio password; per gli account email serve prima la password attuale, per gli account Google si imposta direttamente quella nuova
- **Password dimenticata** — inserisci l'email registrata, clicca "Invia email di reimpostazione" e segui il link nell'email
- **Disconnetti** — esce dall'account su questo dispositivo e svuota la cache di sessione locale


## Pagina account senza accesso

Se apri direttamente `/user` senza aver effettuato l'accesso, la pagina mostra "Accedi per vedere il tuo account", con il pulsante di accesso e un ritorno alla home. Se il caricamento non riesce compare "Riprova", senza mascherare l'errore con una pagina vuota.

## Documentazione correlata

- [Per iniziare](./getting-started) - Uso di base
- [La Mia Collezione](./my-collection) - Gestione dei preferiti
- [Prompt personalizzati](./user-prompts) - Creare e gestire
