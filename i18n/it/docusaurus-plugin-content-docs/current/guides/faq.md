---
sidebar_label: Domande frequenti
title: Domande frequenti su AI Short | Uso, ottimizzazione, uso commerciale e privacy
description: AiShort è gratuito? Funziona tra modelli diversi? Si può usare in progetti commerciali? 14 risposte su uso, ottimizzazione, livelli, licenza commerciale e privacy dei dati.
---

# Domande frequenti

## AiShort è un generatore di prompt IA?

No. AiShort è una raccolta di modelli di prompt **curati e organizzati manualmente** per scenario, non uno strumento che genera prompt automaticamente con un LLM. Ogni prompt è selezionato e classificato per tag; basta copiarlo e incollarlo in qualsiasi strumento di conversazione IA come ChatGPT / Claude / Gemini / DeepSeek. Se cerchi strumenti che "generano il prompt a partire da una richiesta", PromptPerfect e ChatGPT prompt generator sono un'altra categoria di prodotto.

## AiShort è a pagamento? Serve una API Key?

È completamente gratuito: **nessuna API Key, nessuna registrazione**. Per sfogliare, cercare e copiare i prompt non serve alcun account.

Dopo la registrazione sblocchi funzioni aggiuntive come preferiti con trascinamento, tag personalizzati, creazione e gestione di prompt privati, condivisione e voto nella community, commenti, esportazione dati in JSON e sistema di livelli: sempre gratis. Il codice è interamente open source su [GitHub](https://github.com/rockbenben/ChatGPT-Shortcut).

Nota: AiShort fornisce solo i prompt; **se l'uso del modello IA sia a pagamento dipende dal servizio IA che usi** (per esempio la versione gratuita o a pagamento di ChatGPT, la fatturazione delle API e così via).

## Quanti prompt sono raccolti? Quali scenari coprono?

AiShort raccoglie complessivamente **oltre 5000 prompt**, divisi in due librerie:

- **Libreria curata** —— selezionata a mano, classificata in **25 tag di scenario**, tradotta completamente in 18 lingue. Tag coperti: Aiuto alla scrittura, IT/Programmazione, Articolo/Rapporto, SEO, Funzioni aziendali, Accademico/Insegnante, Istruzione/Studenti, Lingua/Traduzione, Psicologia/Sociale, Allenamento mentale, Strumenti di produttività, Terminale/Interprete, Dibattito/Discorso, Critica/Valutazione, Curiosità, Enciclopedia della vita, Salute medica, Consulente finanziario, Musica e Arte, Filosofia/Religione, Testo/Parole, Giochi divertenti, Consulente professionale e altri.
- **[Libreria della community](./community)** —— la parte più ampia, alimentata dalle pubblicazioni continue degli utenti, ordinabile per popolarità o per data, con ricerca e filtri; gli scenari sono più specifici e ampi rispetto alla libreria curata.

Se nella libreria curata non trovi quello che cerchi, prova a cercare ancora nella libreria della community.

## Quali modelli IA sono supportati? Lo stesso prompt funziona su modelli diversi?

I prompt di AiShort sono universali: **si adattano a qualsiasi scenario in cui puoi inserire un prompt**, non solo alle pagine di chat ma anche a strumenti di programmazione come Cursor, chiamate API, agenti IA e così via. Qui i modelli conversazionali più comuni:

- Internazionali: ChatGPT, Gemini, Claude, Grok
- Cinesi: DeepSeek, Qwen (Tongyi Qianwen), ERNIE Bot, Doubao, Kimi, ChatGLM, iFlytek Spark, Tencent Yuanbao
- Piattaforme API: OpenRouter, SiliconFlow, Groq

L'elenco completo è in [Per iniziare → Modelli IA più comuni](./getting-started#modelli-ia-più-comuni).

**Compatibilità tra modelli**: i prompt testuali non dipendono dal modello: per attività generali come scrittura, traduzione, programmazione e domande e risposte, lo stesso prompt funziona bene sui principali grandi modelli linguistici, e ogni prompt di AiShort non è associato per default a un modello specifico. L'unica eccezione sono i prompt per la generazione di immagini (Midjourney / Stable Diffusion / DALL·E), che vanno adattati alla sintassi di ciascuno.

## Perché i prompt sono in inglese?

I modelli IA capiscono l'inglese con maggiore precisione e producono output più stabili. Anche i prompt in cinese funzionano, ma ripetendo più volte lo stesso prompt in cinese i risultati variano di più. Per gli scenari importanti consigliamo l'inglese.

> 💡 Vuoi una risposta in italiano? Aggiungi in fondo al prompt la frase `respond in Italian`.

## Devo inserire il prompt ogni volta?

**Chiamate API**: imposta il prompt come `system prompt` e sarà valido automaticamente nelle conversazioni successive.

**Versione web**: se non cambi conversazione, ChatGPT ricorda il prompt corrente. Se le risposte iniziano a deviare significa che lo ha "dimenticato": incollalo di nuovo.

**Trucco**: salva le conversazioni più usate tra i segnalibri del browser, oppure salva i prompt più usati in [La Mia Collezione](./my-collection) e aprili direttamente la volta dopo.

## Come scelgo il prompt giusto?

Parti dal risultato che vuoi e cerca all'indietro: per scrivere un articolo usa il tag [`write`](/?tags=write) o [`article`](/?tags=article); per scrivere codice usa [`code`](/?tags=code) o [`interpreter`](/?tags=interpreter); per tradurre usa [`language`](/?tags=language); per il gioco di ruolo usa [`games`](/?tags=games); se non conosci i tag cerca direttamente per parola chiave, oppure apri "Altri (17)" per vedere tutti i tag. Ogni scheda mostra la popolarità (numero di copie): i prompt più copiati di solito sono anche più affidabili.

## Perché non trovo prompt pertinenti?

La ricerca nella home copre la **libreria curata**; dopo l'accesso cerca anche nei tuoi preferiti e nei prompt personalizzati. Se la home non trova nulla, AiShort cerca automaticamente anche nei [Prompt della Community](./community) e i risultati della community sono contrassegnati con la fonte; puoi anche cercare direttamente nella pagina della community, dove **non serve l'accesso**.

Se non trovi nulla in nessuno dei due posti, prova con una parola chiave più breve oppure rimuovi i filtri dei tag e riprova: i tag selezionati limitano la ricerca a quei tag.

## Cosa fare se l'IA produce informazioni false?

A volte l'IA produce "allucinazioni": informazioni che sembrano plausibili ma sono sbagliate. Come gestirle:

1. **Verifica le informazioni chiave**: soprattutto dati, citazioni e codice
2. **Ottimizza in più turni**: chiedi all'IA di ricontrollare e migliorare la risposta
3. **Verifica incrociata**: usa prompt o modelli diversi per validare le conclusioni importanti

Un prompt adeguato riduce le allucinazioni dell'IA.

## Come migliorare un prompt che non dà buoni risultati?

Non cambiare subito prompt: prova prima a intervenire in queste direzioni:

1. **Prima compila le variabili in modo concreto** — completa i `[segnaposto]` del prompt con "Compila variabili" nella pagina di dettaglio, aggiungendo stile, lunghezza, ambito, profilo del destinatario e altri dettagli, poi copia il "contenuto compilato"
2. **Chiedi all'IA di ottimizzare**: alla risposta insoddisfacente chiedi "rendila più X" o "riscrivila in stile Y"; di solito in uno o due giri di iterazione l'IA si avvicina all'obiettivo, e puoi anche chiederle di valutare e migliorare la propria risposta
3. **Confronta modelli diversi**: prova lo stesso prompt su un altro modello (Claude / ChatGPT / Gemini / DeepSeek e altri); ogni modello ha i suoi punti di forza e la differenza può essere notevole
4. **Prova la community**: nei [Prompt della Community](./community) potrebbero esserci versioni più adatte; e sei il benvenuto se vuoi condividere lì i tuoi buoni prompt
5. **Invia un feedback**: problemi o suggerimenti di miglioramento? Scrivici tramite [feedback](https://www.aishort.top/it/feedback)

## Come faccio il backup dei miei prompt?

1. Vai a "Il mio account" → "Gestione Dati"
2. Clicca "Esporta dati": il sistema genera e scarica automaticamente un file JSON

L'esportazione include prompt, preferiti, ordinamento e tag personalizzati. Per ripristinare, in "Gestione Dati" clicca "Importa dati" oppure trascina dentro il file JSON (regole di unione in [Prompt personalizzati → Importare prompt](./user-prompts#importare-prompt)).

> Nella versione online l'importazione ripristina solo prompt e preferiti; i campi di ordinamento e tag vengono conservati come backup e non sovrascrivono l'ordinamento e i tag attuali.

## I prompt di AiShort si possono usare in progetti commerciali?

Sì, ma la licenza dipende dal caso:

1. I contenuti provenienti da [Awesome ChatGPT Prompts](https://github.com/f/awesome-chatgpt-prompts) seguono **CC0 di pubblico dominio**, senza alcuna restrizione
2. I contenuti creati da AiShort e quelli pubblicati dalla community usano di default la licenza aperta **CC BY-SA 4.0**: uso commerciale, ridistribuzione e adattamento sono consentiti, a condizione di mantenere l'attribuzione ad AiShort / all'autore originale e di permettere che anche i prodotti derivati restino aperti
3. Il copyright dei **contenuti generati dall'IA con i prompt** segue i termini d'uso del fornitore IA che usi (OpenAI / Anthropic / Google e altri); nella maggior parte dei casi appartiene a te
4. Fanno eccezione i rarissimi elementi in cui la descrizione della scheda specifica chiaramente "solo uso personale"

## Come si sale di livello? A cosa serve?

Il livello è calcolato automaticamente in base al **numero di prompt che hai condiviso pubblicamente nella community**: 10 livelli in tutto (L0–L9, visualizzati come L00–L09), da Esploratore Novizio a Polvere di Stelle, con soglie rispettivamente di 0 / 1 / 3 / 8 / 18 / 35 / 60 / 100 / 160 / 260 prompt.

- Il badge di livello in cima a "La Mia Collezione" nella home e la pagina [Il mio account](./account#il-mio-livello) mostrano il livello attuale e i progressi
- Il livello è solo una vetrina di risultati nella community: non influisce sull'uso, sui preferiti o sull'esportazione dei prompt

## Copiare un prompt da AiShort rivela i miei dati?

No. I prompt di AiShort sono impacchettati come risorse statiche JSON nel sito e **l'azione di copia avviene localmente nella clipboard del tuo browser**.

I **contenuti che inserisci negli segnaposto tra parentesi quadre e le risposte che l'IA ti dà** viaggiano direttamente tra te e la piattaforma IA che hai scelto (ChatGPT / Claude / Gemini / DeepSeek e altre): AiShort non li vede.

Va precisato che: copiando un **prompt curato** viene inviato al backend un **evento di conteggio anonimo** (`POST /cards/<id>/copy`), usato solo per statistiche sulla popolarità di ogni prompt (il "numero di copie" mostrato sulla scheda). **Viene trasmesso solo l'ID della scheda, senza** il contenuto che hai inserito, senza informazioni personali e senza collegamento all'identità dell'utente. La copia dei prompt della community non viene conteggiata.

**Dopo l'accesso all'account**, l'elenco dei preferiti, i prompt personalizzati e le pubblicazioni nella community vengono sincronizzati sul backend per il sync tra dispositivi, e puoi esportarli in JSON in qualsiasi momento.

Il sito online registra anche statistiche anonime sulle sorgenti di traffico (per esempio da quali servizi IA arrivano le visite) e sulle visualizzazioni delle pagine, per migliorare il prodotto e non per identificare le persone. L'estensione per browser salva preferenze e stato di accesso nella memoria locale dell'estensione e non legge il contenuto delle pagine che visiti. Per tutti i dettagli consulta la [politica sulla privacy](../privacy-policy).

## Documentazione correlata

- [Per iniziare](./getting-started) - Uso di base
- [La Mia Collezione](./my-collection) - Preferiti e gestione dei tag
- [Prompt della Community](./community) - Scoprire e condividere
- [Gestione account](./account) - Accesso, livello e gestione dati
