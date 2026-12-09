---
sidebar_label: Deploy del progetto
title: Guida al deploy di AI Short | Vercel e Docker in configurazione
description: Metti online il progetto AI Short in pochi passi! Supporta Vercel, Cloudflare e Docker, con configurazione personalizzata e aggiornamento automatico.
---

# Deploy del progetto

> **A chi è rivolto**: a chi vuole distribuire o personalizzare AiShort. Gli utenti normali possono usare direttamente [aishort.top](https://www.aishort.top), senza leggere questa pagina.

## Scegliere la forma di deploy

Prima scegli una forma di deploy in base alle tue esigenze:

| Forma                                | Backend                        | Descrizione                                                                                                                                         |
| ------------------------------------ | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Deploy standard** (predefinito)    | Riutilizza il backend ufficiale condiviso | Dopo il fork puoi personalizzare nome, descrizione e prompt del sito (vedi [Configurazione e personalizzazione](./deploy/configuration)); accesso, preferiti, community e sincronizzazione sono pronti all'uso |
| **Versione con deploy offline**      | Nessun backend, dati nel browser | Per reti aziendali interne, reti governative e ambienti senza Internet; nessun account richiesto                                                    |
| **Self-hosting completo con backend** | Backend indipendente           | Serve un sistema di account autonomo, controllo completo dei dati, community privata                                                                |

Le prime due forme si gestiscono seguendo questa pagina. Per la terza, dato che il servizio backend non è open source, [scrivi all'autore via email](mailto:qingwhat@gmail.com) spiegando brevemente il tuo scenario d'uso e la scala: riceverai una soluzione di deploy e supporto.

## Documentazione di deploy

La documentazione è divisa nelle seguenti pagine in base al flusso di deploy; consulta quelle che ti servono:

- **[Deploy standard](./deploy/standard)** —— riutilizza il backend ufficiale condiviso e supporta quattro modalità: build locale, Vercel, Cloudflare Pages e Docker.
- **[Versione con deploy offline](./deploy/offline)** —— soluzione offline per reti aziendali interne, reti governative e ambienti senza Internet, senza backend né account.
- **[Configurazione e personalizzazione](./deploy/configuration)** —— modifica titolo, descrizione e prompt del sito, e collega un backend personalizzato.
- **[Attivare gli aggiornamenti sincronizzati](./deploy/sync-updates)** —— mantieni il fork aggiornato rispetto all'upstream, senza restare indietro con le funzionalità.
